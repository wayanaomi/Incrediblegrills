"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { formatNaira } from "@/lib/format";
import { Logo } from "@/components/Logo";

type OrderItem = {
  id: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
};

type Order = {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  deliveryAddress: string;
  instructions: string | null;
  channel: "WEBSITE" | "WHATSAPP";
  status: string;
  paymentStatus: string;
  subtotal: number;
  deliveryFee: number | null;
  total: number | null;
  createdAt: string;
  items: OrderItem[];
};

type DashboardData = {
  totalOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
  paidRevenue: number;
};

const statuses = [
  "PENDING",
  "CONFIRMED",
  "PREPARING",
  "DISPATCHED",
  "DELIVERED",
  "CANCELLED",
];

const paymentStatuses = ["UNPAID", "PENDING", "PAID", "FAILED"];

export default function AdminDashboard() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [summary, setSummary] = useState<DashboardData>({
    totalOrders: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
    paidRevenue: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [channelFilter, setChannelFilter] = useState("ALL");
  const [updating, setUpdating] = useState<string | null>(null);

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams();

      if (search.trim()) params.set("search", search.trim());
      if (statusFilter !== "ALL") params.set("status", statusFilter);
      if (channelFilter !== "ALL") params.set("channel", channelFilter);

      const response = await fetch(`/api/admin/orders?${params.toString()}`, {
        cache: "no-store",
      });

      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Could not load orders.");
      }

      setOrders(data.orders);
      setSummary(data.summary);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, channelFilter, router]);

  useEffect(() => {
    void loadOrders();
  }, [loadOrders]);

  async function updateOrder(
    orderId: string,
    field: "status" | "paymentStatus",
    value: string
  ) {
    setUpdating(orderId);
    setError("");

    try {
      const response = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, [field]: value }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Could not update order.");
      }

      await loadOrders();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setUpdating(null);
    }
  }

  async function logout() {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      router.replace("/admin/login");
      router.refresh();
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f8f3]">
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <div className="flex items-center gap-3">
            <Logo className="[&_img]:h-16" />
            <p className="text-xs text-gray-700">Incrediblegrills administration</p>
          </div>

          <button
            onClick={logout}
            className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Sign out
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
            <p className="mt-1 text-sm text-gray-700">
              Manage customer orders and store activity.
            </p>
          </div>

          <button
            onClick={() => void loadOrders()}
            disabled={loading}
            className="rounded-xl bg-[#cf2418] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#a91b14] disabled:opacity-50"
          >
            {loading ? "Refreshing..." : "Refresh orders"}
          </button>
        </div>

        <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "All orders", value: summary.totalOrders.toLocaleString() },
            { label: "Pending orders", value: summary.pendingOrders.toLocaleString() },
            { label: "Delivered orders", value: summary.deliveredOrders.toLocaleString() },
            { label: "Paid revenue", value: formatNaira(summary.paidRevenue) },
          ].map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <p className="text-sm text-gray-700">{metric.label}</p>
              <p className="mt-3 text-2xl font-bold text-gray-900">{metric.value}</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-gray-900">Order history</h2>
            <p className="text-sm text-gray-700">
              Search orders and update their status.
            </p>
          </div>

          <div className="mb-6 grid gap-3 md:grid-cols-3">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search reference, customer or phone"
              className="rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-[#cf2418]"
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-[#cf2418]"
            >
              <option value="ALL">All order statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>

            <select
              value={channelFilter}
              onChange={(event) => setChannelFilter(event.target.value)}
              className="rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-[#cf2418]"
            >
              <option value="ALL">All order channels</option>
              <option value="WEBSITE">Website</option>
              <option value="WHATSAPP">WhatsApp</option>
            </select>
          </div>

          {error && (
            <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {loading ? (
            <p className="py-12 text-center text-sm text-gray-700">Loading orders...</p>
          ) : orders.length === 0 ? (
            <div className="py-14 text-center">
              <p className="font-semibold text-gray-700">No orders found</p>
              <p className="mt-1 text-sm text-gray-700">
                Orders matching these filters will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {orders.map((order) => (
                <article key={order.id} className="rounded-xl border border-gray-200 p-4 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-bold text-gray-900">{order.orderNumber}</p>
                      <p className="mt-1 text-sm text-gray-700">
                        {new Date(order.createdAt).toLocaleString()}
                      </p>
                    </div>

                    <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
                      {order.channel}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-5 md:grid-cols-2">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">Customer details</h3>
                      <p className="mt-2 text-sm text-gray-700">{order.customerName}</p>
                      <p className="text-sm text-gray-700">{order.phone}</p>
                      <p className="mt-1 text-sm text-gray-700">{order.deliveryAddress}</p>
                      {order.instructions && (
                        <p className="mt-2 text-sm text-gray-700">
                          Instructions: {order.instructions}
                        </p>
                      )}
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">Items</h3>
                      <div className="mt-2 space-y-2">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex justify-between gap-3 text-sm">
                            <span className="text-gray-700">
                              {item.quantity} × {item.productName}
                            </span>
                            <span className="font-medium text-gray-900">
                              {formatNaira(item.lineTotal)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 border-t border-gray-100 pt-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-700">Meal subtotal</span>
                          <strong>{formatNaira(order.subtotal)}</strong>
                        </div>
                        <div className="mt-1 flex justify-between">
                          <span className="text-gray-700">Delivery fee</span>
                          <span>{order.deliveryFee === null ? "To be confirmed" : formatNaira(order.deliveryFee)}</span>
                        </div>
                        {order.total !== null && (
                          <div className="mt-2 flex justify-between font-bold">
                            <span>Total</span>
                            <span>{formatNaira(order.total)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 border-t border-gray-100 pt-4 sm:grid-cols-2">
                    <label className="text-xs font-semibold text-gray-700">
                      ORDER STATUS
                      <select
                        value={order.status}
                        disabled={updating === order.id}
                        onChange={(event) => void updateOrder(order.id, "status", event.target.value)}
                        className="mt-2 block w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm font-medium text-gray-800"
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    </label>

                    <label className="text-xs font-semibold text-gray-700">
                      PAYMENT STATUS
                      <select
                        value={order.paymentStatus}
                        disabled={updating === order.id}
                        onChange={(event) => void updateOrder(order.id, "paymentStatus", event.target.value)}
                        className="mt-2 block w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm font-medium text-gray-800"
                      >
                        {paymentStatuses.map((status) => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    </label>
                  </div>

                  {updating === order.id && (
                    <p className="mt-3 text-xs text-gray-700">Saving update...</p>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
