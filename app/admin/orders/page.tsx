"use client";

import { useState, useEffect } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { useOrdersStore, STATUS_FLOW } from "@/store/ordersStore";
import { PlacedOrder, OrderStatus } from "@/types";
import {
  Search,
  Filter,
  Printer,
  XCircle,
  CheckCircle2,
  Clock,
  Eye,
  Truck,
  Store,
  UtensilsCrossed,
  ArrowRight,
  X,
  FileText,
} from "lucide-react";
import Link from "next/link";

export default function AdminOrdersPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const { orders, updateStatus, cancelOrder } = useOrdersStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const [selectedOrderForDetail, setSelectedOrderForDetail] = useState<PlacedOrder | null>(null);
  const [selectedOrderForReceipt, setSelectedOrderForReceipt] = useState<PlacedOrder | null>(null);
  const [cancellingOrder, setCancellingOrder] = useState<PlacedOrder | null>(null);
  const [cancelReason, setCancelReason] = useState("Kitchen out of selected ingredients");

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerPhone.includes(searchQuery);

    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    const matchesType = typeFilter === "all" || order.orderType === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  const handlePrintReceipt = () => {
    window.print();
  };

  const handleConfirmCancel = () => {
    if (cancellingOrder) {
      cancelOrder(cancellingOrder.reference, cancelReason);
      setCancellingOrder(null);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-primaryDark">Order Management</h1>
            <p className="text-xs sm:text-sm text-mutedText mt-1">
              Process customer tickets, advance kitchen statuses, and print kitchen orders.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-mutedText bg-white px-3 py-1.5 rounded-xl border border-[#E9E2D9]">
              Total: {orders.length} orders
            </span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 rounded-3xl border border-[#E9E2D9] shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mutedText" />
            <input
              type="text"
              placeholder="Search reference, customer name, phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-warmCream/60 rounded-full text-xs outline-none border border-transparent focus:border-terracotta"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-1.5 text-xs text-mutedText">
              <Filter size={14} />
              <span>Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-warmCream/60 border border-[#E9E2D9] rounded-xl px-3 py-1.5 text-xs font-semibold text-primaryDark outline-none focus:border-terracotta"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="preparing">Preparing</option>
                <option value="ready">Ready</option>
                <option value="out_for_delivery">Out for Delivery</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-mutedText">
              <span>Type:</span>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="bg-warmCream/60 border border-[#E9E2D9] rounded-xl px-3 py-1.5 text-xs font-semibold text-primaryDark outline-none focus:border-terracotta"
              >
                <option value="all">All Types</option>
                <option value="delivery">Delivery</option>
                <option value="pickup">Pickup</option>
                <option value="dine_in">Dine-In</option>
              </select>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-3xl border border-[#E9E2D9] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-warmCream/60 border-b border-gray-100 text-mutedText uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-4">Ticket / Ref</th>
                  <th className="p-4">Date &amp; Time</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Order Type</th>
                  <th className="p-4">Dishes</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-12 text-center text-mutedText">
                      No orders match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order.reference} className="hover:bg-warmCream/20 transition-colors">
                      <td className="p-4 font-mono font-bold text-primaryDark">
                        {order.reference}
                      </td>
                      <td className="p-4 text-mutedText">
                        {new Date(order.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        <span className="block text-[10px] text-stone-400">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </span>
                      </td>
                      <td className="p-4">
                        <p className="font-semibold text-primaryDark">{order.customerName}</p>
                        <p className="text-[11px] text-mutedText">{order.customerPhone}</p>
                      </td>
                      <td className="p-4 capitalize">
                        <span className="inline-flex items-center gap-1 font-medium text-secondaryDark">
                          {order.orderType === "delivery" ? <Truck size={13} /> : <Store size={13} />}
                          {order.orderType}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="font-semibold text-primaryDark">
                          {order.items.reduce((s, i) => s + i.quantity, 0)} items
                        </span>
                      </td>
                      <td className="p-4 font-bold text-primaryDark">
                        ${order.total.toFixed(2)}
                      </td>
                      <td className="p-4">
                        <select
                          value={order.status}
                          onChange={(e) => updateStatus(order.reference, e.target.value as OrderStatus)}
                          className={`text-[11px] font-bold uppercase rounded-lg px-2.5 py-1 outline-none border cursor-pointer ${
                            order.status === "completed"
                              ? "bg-green-50 text-green-700 border-green-200"
                              : order.status === "cancelled"
                              ? "bg-red-50 text-red-700 border-red-200"
                              : order.status === "preparing"
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : "bg-primaryDark text-white border-primaryDark"
                          }`}
                        >
                          {STATUS_FLOW.concat(["cancelled"]).map((s) => (
                            <option key={s} value={s} className="bg-white text-primaryDark">
                              {s.replace(/_/g, " ")}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setSelectedOrderForDetail(order)}
                            className="p-1.5 rounded-lg border border-gray-200 hover:border-terracotta text-secondaryDark transition-colors"
                            title="View Full Details"
                          >
                            <Eye size={14} />
                          </button>
                          <button
                            onClick={() => setSelectedOrderForReceipt(order)}
                            className="p-1.5 rounded-lg border border-gray-200 hover:border-terracotta text-secondaryDark transition-colors"
                            title="Print Receipt"
                          >
                            <Printer size={14} />
                          </button>
                          {order.status !== "cancelled" && (
                            <button
                              onClick={() => setCancellingOrder(order)}
                              className="p-1.5 rounded-lg border border-gray-200 hover:border-red-500 hover:text-red-500 text-mutedText transition-colors"
                              title="Cancel Order"
                            >
                              <XCircle size={14} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal: Order Details Drawer / Dialog */}
        {selectedOrderForDetail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primaryDark/60 backdrop-blur-sm">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E9E2D9] max-h-[90vh] overflow-y-auto space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-mutedText">
                    Order Details
                  </span>
                  <h3 className="text-2xl font-mono font-bold text-primaryDark">
                    {selectedOrderForDetail.reference}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedOrderForDetail(null)}
                  className="p-2 text-mutedText hover:text-primaryDark rounded-full hover:bg-warmCream"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Customer Contact */}
              <div className="p-4 bg-warmCream/60 rounded-2xl border border-[#E9E2D9] text-xs space-y-1.5">
                <p>
                  <span className="font-semibold text-primaryDark">Customer:</span>{" "}
                  {selectedOrderForDetail.customerName}
                </p>
                <p>
                  <span className="font-semibold text-primaryDark">Phone:</span>{" "}
                  {selectedOrderForDetail.customerPhone}
                </p>
                <p>
                  <span className="font-semibold text-primaryDark">Email:</span>{" "}
                  {selectedOrderForDetail.customerEmail}
                </p>
                {selectedOrderForDetail.address && (
                  <p>
                    <span className="font-semibold text-primaryDark">Address:</span>{" "}
                    {selectedOrderForDetail.address}
                  </p>
                )}
                {selectedOrderForDetail.notes && (
                  <p className="text-terracotta italic pt-1">
                    Customer Note: "{selectedOrderForDetail.notes}"
                  </p>
                )}
              </div>

              {/* Items List */}
              <div className="space-y-3">
                <h4 className="font-bold text-xs uppercase text-mutedText tracking-wider">
                  Ordered Dishes
                </h4>
                {selectedOrderForDetail.items.map((item, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-xl text-xs flex justify-between gap-3">
                    <div>
                      <p className="font-bold text-primaryDark">
                        {item.quantity} × {item.name}
                      </p>
                      {item.customizations && (
                        <p className="text-[11px] text-mutedText mt-0.5">
                          {item.customizations.map((c) => c.optionName).join(", ")}
                        </p>
                      )}
                      {item.specialInstructions && (
                        <p className="text-[10px] text-terracotta italic">
                          "{item.specialInstructions}"
                        </p>
                      )}
                    </div>
                    <span className="font-bold text-primaryDark">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-gray-100 pt-3 space-y-1 text-xs text-mutedText">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${selectedOrderForDetail.subtotal.toFixed(2)}</span>
                </div>
                {selectedOrderForDetail.discount > 0 && (
                  <div className="flex justify-between text-green-600 font-semibold">
                    <span>Discount</span>
                    <span>-${selectedOrderForDetail.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charge</span>
                  <span>${selectedOrderForDetail.delivery.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (8.25%)</span>
                  <span>${selectedOrderForDetail.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-primaryDark pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span className="text-terracotta">
                    ${selectedOrderForDetail.total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => {
                    setSelectedOrderForReceipt(selectedOrderForDetail);
                    setSelectedOrderForDetail(null);
                  }}
                  className="flex-1 py-2.5 rounded-full bg-primaryDark text-white text-xs font-bold hover:bg-terracotta transition-colors flex items-center justify-center gap-1.5"
                >
                  <Printer size={14} /> Print Order Receipt
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal: Printable Receipt */}
        {selectedOrderForReceipt && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primaryDark/60 backdrop-blur-sm">
            <div className="bg-white rounded-3xl max-w-sm w-full p-6 sm:p-8 shadow-2xl border border-gray-300 font-mono text-xs text-primaryDark space-y-4">
              <div className="text-center pb-4 border-b border-dashed border-gray-400">
                <h3 className="font-serif font-bold text-2xl uppercase tracking-wider">SAVORA</h3>
                <p className="text-[10px] text-mutedText">123 Culinary Avenue, Foodville</p>
                <p className="text-[10px] text-mutedText">Tel: (555) 010-0123</p>
                <p className="text-[11px] font-bold mt-2">
                  TICKET #{selectedOrderForReceipt.reference}
                </p>
                <p className="text-[10px] text-mutedText">
                  {new Date(selectedOrderForReceipt.createdAt).toLocaleString()}
                </p>
              </div>

              <div className="space-y-1 text-[11px]">
                <p>CUSTOMER: {selectedOrderForReceipt.customerName.toUpperCase()}</p>
                <p>TYPE: {selectedOrderForReceipt.orderType.toUpperCase()}</p>
                {selectedOrderForReceipt.address && (
                  <p>DELIVER TO: {selectedOrderForReceipt.address}</p>
                )}
              </div>

              <div className="border-t border-b border-dashed border-gray-400 py-3 space-y-2">
                {selectedOrderForReceipt.items.map((item, i) => (
                  <div key={i} className="flex justify-between">
                    <div>
                      <p className="font-bold">
                        {item.quantity}x {item.name}
                      </p>
                      {item.customizations && (
                        <p className="text-[10px] text-mutedText">
                          {item.customizations.map((c) => c.optionName).join(", ")}
                        </p>
                      )}
                    </div>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-1 text-right">
                <div className="flex justify-between">
                  <span>SUBTOTAL:</span>
                  <span>${selectedOrderForReceipt.subtotal.toFixed(2)}</span>
                </div>
                {selectedOrderForReceipt.discount > 0 && (
                  <div className="flex justify-between">
                    <span>DISCOUNT:</span>
                    <span>-${selectedOrderForReceipt.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>DELIVERY:</span>
                  <span>${selectedOrderForReceipt.delivery.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>TAX:</span>
                  <span>${selectedOrderForReceipt.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-sm pt-2 border-t border-dashed border-gray-400">
                  <span>TOTAL:</span>
                  <span>${selectedOrderForReceipt.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="text-center pt-2 text-[10px] text-mutedText border-t border-dashed border-gray-400">
                <p>THANK YOU FOR DINING WITH US!</p>
                <p>www.savora-restaurant.com</p>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={handlePrintReceipt}
                  className="flex-1 py-2.5 bg-primaryDark text-white rounded-xl font-sans font-bold text-xs hover:bg-terracotta transition-colors flex items-center justify-center gap-1.5"
                >
                  <Printer size={14} /> Send to Printer
                </button>
                <button
                  onClick={() => setSelectedOrderForReceipt(null)}
                  className="px-4 py-2.5 border border-gray-300 rounded-xl font-sans font-semibold text-xs hover:bg-gray-100"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal: Cancellation with Reason */}
        {cancellingOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primaryDark/60 backdrop-blur-sm">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-red-200 space-y-4">
              <h3 className="font-serif font-bold text-xl text-red-600">
                Cancel Order {cancellingOrder.reference}?
              </h3>
              <p className="text-xs text-mutedText">
                Please specify a reason for cancellation. This will update the customer's live tracking view.
              </p>

              <div>
                <label className="block text-xs font-semibold text-mutedText mb-1.5">
                  Cancellation Reason
                </label>
                <select
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-gray-300 outline-none focus:border-red-500"
                >
                  <option value="Customer requested cancellation">Customer requested cancellation</option>
                  <option value="Kitchen out of selected ingredients">Kitchen out of selected ingredients</option>
                  <option value="Delivery address outside delivery range">Delivery address outside delivery range</option>
                  <option value="Restaurant closing early for private event">Restaurant closing early</option>
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleConfirmCancel}
                  className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-colors"
                >
                  Confirm Cancellation
                </button>
                <button
                  onClick={() => setCancellingOrder(null)}
                  className="px-4 py-2.5 border border-gray-300 rounded-xl text-xs font-semibold hover:bg-gray-100"
                >
                  Back
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
