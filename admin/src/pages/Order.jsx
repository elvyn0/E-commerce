import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { currency } from "../App";
import backendUrl from "../api/backendUrl";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";

const STATUS_OPTIONS = [
  "Order Placed",
  "Packing",
  "Shipped",
  "Out for delivery",
  "Delivered",
];

const getStatusBadgeClass = (status) => {
  switch (status) {
    case "Delivered":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Out for delivery":
    case "Shipped":
      return "bg-sky-50 text-sky-700 border-sky-200";
    case "Packing":
      return "bg-amber-50 text-amber-700 border-amber-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

const Order = ({ token }) => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");

  const listAllOrders = useCallback(async () => {
    if (!token) {
      setIsLoading(false);
      return;
    }
    try {
      setIsLoading(true);
      const response = await axios.post(
        backendUrl + "/api/order/list",
        {},
        { headers: { token } }
      );
      if (response.data.success) {
        setOrders([...response.data.orders].reverse());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  const statusHandler = async (event, orderId) => {
    const nextStatus = event.target.value;
    try {
      setUpdatingId(orderId);
      const response = await axios.patch(
        backendUrl + "/api/order/status",
        { orderId, status: nextStatus },
        { headers: { token } }
      );
      if (response.data.success) {
        toast.success(response.data.message);
        await listAllOrders();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setUpdatingId(null);
    }
  };

  useEffect(() => {
    listAllOrders();
  }, [listAllOrders]);

  const filteredOrders = useMemo(() => {
    if (statusFilter === "all") return orders;
    return orders.filter((order) => order.status === statusFilter);
  }, [orders, statusFilter]);

  return (
    <div>
      {/* Header & Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">
            Orders
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-gray-500">
            {isLoading
              ? "Loading orders..."
              : `Showing ${filteredOrders.length} of ${orders.length} orders`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filter orders by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-black focus:outline-none cursor-pointer"
          >
            <option value="all">All Statuses</option>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={listAllOrders}
            disabled={isLoading}
            className="rounded-md border border-gray-300 bg-white px-3.5 py-2 text-xs font-medium uppercase tracking-wider text-gray-700 hover:border-black hover:text-black disabled:opacity-50 transition-colors cursor-pointer"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Orders List */}
      {isLoading && orders.length === 0 ? (
        <div className="flex flex-col gap-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              aria-hidden="true"
              className="rounded-2xl border border-gray-200 bg-white p-6 animate-pulse flex flex-col gap-3"
            >
              <div className="h-4 w-1/3 bg-gray-100 rounded" />
              <div className="h-3.5 w-1/2 bg-gray-100 rounded" />
              <div className="h-3.5 w-1/4 bg-gray-100 rounded" />
            </div>
          ))}
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-14 px-6 text-center">
          <p className="text-sm font-medium text-gray-800">No orders found</p>
          <p className="mt-1 text-xs text-gray-500">
            {statusFilter === "all"
              ? "Customer orders will appear here once placed."
              : "Try switching the status filter."}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filteredOrders.map((order) => {
            const fullName = [
              order.address?.firstName,
              order.address?.lastName,
            ]
              .filter(Boolean)
              .join(" ");
            const isUpdating = updatingId === order._id;

            return (
              <div
                key={order._id}
                className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-sm grid grid-cols-1 lg:grid-cols-[56px_2fr_1.2fr_160px] gap-5 items-start text-xs sm:text-sm text-gray-700 hover:border-gray-300 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center shrink-0">
                  <img
                    className="w-7"
                    src={assets.parcel_icon}
                    alt="Order parcel"
                  />
                </div>

                {/* Items & Customer Address */}
                <div className="min-w-0">
                  <div className="flex flex-col gap-1">
                    {order.items.map((item, idx) => (
                      <p key={idx} className="font-medium text-gray-900">
                        {item.name}{" "}
                        <span className="text-gray-500 font-normal">
                          × {item.quantity}
                        </span>
                        {item.size && (
                          <span className="ml-2 inline-block rounded bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-700">
                            {item.size}
                          </span>
                        )}
                      </p>
                    ))}
                  </div>

                  {order.address && (
                    <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500 space-y-0.5">
                      <p className="font-semibold text-gray-800">{fullName}</p>
                      <p>{order.address.street}</p>
                      <p>
                        {[
                          order.address.city,
                          order.address.state,
                          order.address.country,
                          order.address.zipcode,
                        ]
                          .filter(Boolean)
                          .join(", ")}
                      </p>
                      <p className="text-gray-600">{order.address.phone}</p>
                    </div>
                  )}
                </div>

                {/* Order Meta & Total */}
                <div className="flex flex-col gap-1.5 text-xs sm:text-sm">
                  <p className="text-base font-semibold text-gray-900">
                    {currency}
                    {order.amount}
                  </p>
                  <p className="text-gray-600">
                    Items:{" "}
                    <span className="font-medium text-gray-800">
                      {order.items.length}
                    </span>
                  </p>
                  <p className="text-gray-600">
                    Method:{" "}
                    <span className="font-medium text-gray-800 uppercase">
                      {order.paymentMethod}
                    </span>
                  </p>
                  <p className="text-gray-600">
                    Payment:{" "}
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-medium ${
                        order.payment
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {order.payment ? "Paid" : "Pending"}
                    </span>
                  </p>
                  <p className="text-gray-500">
                    Date:{" "}
                    {new Date(order.date).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>

                {/* Status Control */}
                <div className="flex flex-col gap-2">
                  <span
                    className={`w-fit rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${getStatusBadgeClass(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                  <select
                    aria-label={`Order status for ${fullName || order._id}`}
                    disabled={isUpdating}
                    onChange={(event) => statusHandler(event, order._id)}
                    value={order.status}
                    className="w-full rounded-md border border-gray-300 bg-white px-2.5 py-2 text-xs sm:text-sm font-medium text-gray-800 focus:border-black focus:outline-none disabled:opacity-50 cursor-pointer"
                  >
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Order;
