import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { OrderChannel } from "@prisma/client";
import { menuItems } from "@/data/menu";
import { prisma } from "@/lib/prisma";
import { formatNaira } from "@/lib/format";

export const runtime = "nodejs";

type IncomingItem = {
  productId?: unknown;
  quantity?: unknown;
};

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const customerName =
      typeof body.customerName === "string" ? body.customerName.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const deliveryAddress =
      typeof body.deliveryAddress === "string"
        ? body.deliveryAddress.trim()
        : "";
    const instructions =
      typeof body.instructions === "string" ? body.instructions.trim() : "";

    const channel =
      body.channel === "WHATSAPP"
        ? OrderChannel.WHATSAPP
        : body.channel === "WEBSITE"
          ? OrderChannel.WEBSITE
          : null;

    if (!customerName || customerName.length > 120) {
      return NextResponse.json(
        { error: "Enter a valid customer name." },
        { status: 400 },
      );
    }

    if (!/^[0-9+\s()-]{7,20}$/.test(phone)) {
      return NextResponse.json(
        { error: "Enter a valid phone number." },
        { status: 400 },
      );
    }

    if (!deliveryAddress || deliveryAddress.length > 500) {
      return NextResponse.json(
        { error: "Enter a valid delivery address." },
        { status: 400 },
      );
    }

    if (instructions.length > 1000) {
      return NextResponse.json(
        { error: "Delivery instructions are too long." },
        { status: 400 },
      );
    }

    if (!channel) {
      return NextResponse.json(
        { error: "Choose a valid ordering method." },
        { status: 400 },
      );
    }

    if (
      !Array.isArray(body.items) ||
      body.items.length === 0 ||
      body.items.length > 20
    ) {
      return NextResponse.json(
        { error: "Your cart is empty or contains too many different meals." },
        { status: 400 },
      );
    }

    const orderItems = [];

    for (const requested of body.items as IncomingItem[]) {
      const product = menuItems.find(
        (item) => item.id === requested.productId,
      );
      const quantity = requested.quantity;

      if (
        !product ||
        typeof quantity !== "number" ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 20
      ) {
        return NextResponse.json(
          { error: "One or more meals or quantities are invalid." },
          { status: 400 },
        );
      }

      orderItems.push({
        productId: product.id,
        productName: product.name,
        unitPrice: product.price,
        quantity,
        lineTotal: product.price * quantity,
      });
    }

    const subtotal = orderItems.reduce(
      (sum, item) => sum + item.lineTotal,
      0,
    );

    const orderNumber = `IG-${new Date()
      .toISOString()
      .slice(0, 10)
      .replace(/-/g, "")}-${randomUUID().slice(0, 8).toUpperCase()}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        customerName,
        phone,
        deliveryAddress,
        instructions: instructions || null,
        channel,
        subtotal,
        deliveryFee: null,
        total: null,
        items: { create: orderItems },
      },
      select: {
        id: true,
        orderNumber: true,
        channel: true,
        status: true,
        subtotal: true,
        createdAt: true,
        items: {
          select: {
            productName: true,
            unitPrice: true,
            quantity: true,
            lineTotal: true,
          },
        },
      },
    });

    let whatsappUrl: string | undefined;

    if (channel === OrderChannel.WHATSAPP) {
      const whatsappNumber = (process.env.INCREDIBLEGRILLS_WHATSAPP_NUMBER || "2349123004703").replace(
        /\D/g,
        "",
      );

      if (!whatsappNumber) {
        return NextResponse.json(
          {
            error:
              "Your order was saved, but Incrediblegrills' WhatsApp number is not configured correctly. Contact the store with your order reference.",
            orderNumber: order.orderNumber,
          },
          { status: 503 },
        );
      }

      const itemLines = order.items
        .map(
          (item) =>
            `- ${item.productName} x${item.quantity}: ${formatNaira(item.lineTotal)}`,
        )
        .join("\n");

      const message = [
        "Hello Incrediblegrills! I'd like to complete my WhatsApp order.",
        "",
        `Order reference: ${order.orderNumber}`,
        `Name: ${customerName}`,
        `Phone: ${phone}`,
        `Delivery address: ${deliveryAddress}`,
        "",
        "Order details:",
        itemLines,
        "",
        `Meal subtotal: ${formatNaira(order.subtotal)}`,
        "Delivery fee: Please confirm.",
        "",
        instructions ? `Delivery instructions: ${instructions}` : "",
        "",
        "Please confirm availability and delivery details. Thank you!",
      ]
        .filter(Boolean)
        .join("\n");

      whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your order has been saved.",
        order,
        ...(whatsappUrl ? { whatsappUrl } : {}),
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Incrediblegrills order creation failed:", error);

    return NextResponse.json(
      { error: "We couldn't save your order. Please try again." },
      { status: 500 },
    );
  }
}
