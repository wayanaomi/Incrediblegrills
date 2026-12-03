import { NextRequest, NextResponse } from "next/server";
import { OrderChannel, OrderStatus, PaymentStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { verifyAdminSession } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!(await verifyAdminSession())) {
    return NextResponse.json(
      { success: false, message: "Unauthorized." },
      { status: 401 }
    );
  }

  try {
    const params = request.nextUrl.searchParams;
    const status = params.get("status");
    const channel = params.get("channel");
    const search = params.get("search")?.trim();

    const where = {
      ...(status && Object.values(OrderStatus).includes(status as OrderStatus)
        ? { status: status as OrderStatus }
        : {}),
      ...(channel && Object.values(OrderChannel).includes(channel as OrderChannel)
        ? { channel: channel as OrderChannel }
        : {}),
      ...(search
        ? {
            OR: [
              { orderNumber: { contains: search, mode: "insensitive" as const } },
              { customerName: { contains: search, mode: "insensitive" as const } },
              { phone: { contains: search, mode: "insensitive" as const } },
            ],
          }
        : {}),
    };

    const [orders, totalOrders, pendingOrders, deliveredOrders, paidRevenue] =
      await Promise.all([
        prisma.order.findMany({
          where,
          include: { items: true },
          orderBy: { createdAt: "desc" },
        }),
        prisma.order.count(),
        prisma.order.count({ where: { status: "PENDING" } }),
        prisma.order.count({ where: { status: "DELIVERED" } }),
        prisma.order.aggregate({
          where: { paymentStatus: "PAID", total: { not: null } },
          _sum: { total: true },
        }),
      ]);

    return NextResponse.json({
      success: true,
      summary: {
        totalOrders,
        pendingOrders,
        deliveredOrders,
        paidRevenue: paidRevenue._sum.total ?? 0,
      },
      orders,
    });
  } catch (error) {
    console.error("Admin orders fetch error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to load orders." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  if (!(await verifyAdminSession())) {
    return NextResponse.json(
      { success: false, message: "Unauthorized." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const { orderId, status, paymentStatus } = body ?? {};

    if (typeof orderId !== "string" || !orderId.trim()) {
      return NextResponse.json(
        { success: false, message: "A valid order ID is required." },
        { status: 400 }
      );
    }

    const data: {
      status?: OrderStatus;
      paymentStatus?: PaymentStatus;
    } = {};

    if (status !== undefined) {
      if (!Object.values(OrderStatus).includes(status as OrderStatus)) {
        return NextResponse.json(
          { success: false, message: "Invalid order status." },
          { status: 400 }
        );
      }
      data.status = status as OrderStatus;
    }

    if (paymentStatus !== undefined) {
      if (!Object.values(PaymentStatus).includes(paymentStatus as PaymentStatus)) {
        return NextResponse.json(
          { success: false, message: "Invalid payment status." },
          { status: 400 }
        );
      }
      data.paymentStatus = paymentStatus as PaymentStatus;
    }

    if (Object.keys(data).length === 0) {
      return NextResponse.json(
        { success: false, message: "No valid updates were provided." },
        { status: 400 }
      );
    }

    const order = await prisma.order.update({
      where: { id: orderId },
      data,
      include: { items: true },
    });

    return NextResponse.json({ success: true, order });
  } catch (error) {
    console.error("Admin order update error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to update this order." },
      { status: 500 }
    );
  }
}
