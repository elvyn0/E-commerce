import React, { useCallback, useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import OptimizedImage from "../components/OptimizedImage";
import RevealCard from "../components/RevealCard";
import ScrollToTopButton from "../components/ScrollToTopButton";

const ORDER_STEPS = [
  "Order Placed",
  "Packing",
  "Shipped",
  "Out for delivery",
  "Delivered",
];

const getStatusBadgeStyle = (status) => {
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

const getDotColor = (status) => {
  switch (status) {
    case "Delivered":
      return "bg-emerald-500";
    case "Out for delivery":
    case "Shipped":
      return "bg-sky-500";
    case "Packing":
      return "bg-amber-500";
    default:
      return "bg-gray-600";
  }
};

function OrderCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="rounded-2xl border border-gray-200 bg-white overflow-hidden animate-pulse"
    >
      <div className="bg-gray-50 px-5 py-4 border-b border-gray-200 flex justify-between gap-4">
        <div className="h-4 w-48 bg-gray-200 rounded" />
        <div className="h-6 w-24 bg-gray-200 rounded-full" />
      </div>
      <div className="p-5 flex gap-4">
        <div className="w-16 sm:w-20 aspect-[3/4] rounded-lg bg-gray-100" />
        <div className="flex-1 space-y-2.5 py-1">
          <div className="h-4 w-1/2 bg-gray-100 rounded" />
          <div className="h-3.5 w-1/3 bg-gray-100 rounded" />
          <div className="h-3.5 w-1/4 bg-gray-100 rounded" />
        </div>
      </div>
    </div>
  );
}

function Orders() {
  const { backendUrl, token, currency } = useContext(ShopContext);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshingId, setRefreshingId] = useState(null);

  const loadOrdersData = useCallback(
    async ({ showToast = false, orderId = null } = {}) => {
      if (!token) return;
      try {
        if (orderId) {
          setRefreshingId(orderId);
        } else {
          setIsLoading(true);
        }

        const response = await axios.post(
          backendUrl + "/api/order/userorders",
          {},
          { headers: { token } }
        );

        if (response.data.success) {
          setOrders([...response.data.orders].reverse());
          if (showToast) {
            toast.success("Order status updated");
          }
        } else if (showToast) {
          toast.error(response.data.message);
        }
      } catch (error) {
        console.log(error);
        if (showToast) {
          toast.error(error.message);
        }
      } finally {
        setIsLoading(false);
        setRefreshingId(null);
      }
    },
    [backendUrl, token]
  );

  useEffect(() => {
    loadOrdersData();
  }, [loadOrdersData]);

  return (
    <div className="border-t border-gray-200 pt-8 pb-16 min-h-[75vh]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div className="text-2xl sm:text-3xl [&>div]:mb-1">
          <Title text1={"MY"} text2={"ORDERS"} />
          {token && !isLoading && (
            <p className="text-xs sm:text-sm text-gray-500">
              {orders.length === 0
                ? "No orders placed yet"
                : `Showing ${orders.length} ${
                    orders.length === 1 ? "order" : "orders"
                  }`}
            </p>
          )}
        </div>

        {token && orders.length > 0 && (
          <button
            type="button"
            onClick={() => loadOrdersData({ showToast: true })}
            disabled={isLoading}
            className="self-start sm:self-auto rounded-md border border-gray-300 bg-white px-4 py-2 text-xs font-medium tracking-wider uppercase text-gray-700 hover:border-black hover:text-black disabled:opacity-50 transition-colors cursor-pointer"
          >
            {isLoading ? "Refreshing..." : "Refresh All"}
          </button>
        )}
      </div>

      {!token ? (
        <div className="my-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-[#faf9f7] py-16 px-6 text-center">
          <p className="text-lg font-medium text-gray-900">
            Sign in to view your orders
          </p>
          <p className="mt-1.5 text-sm text-gray-500 max-w-sm">
            Track shipments, review past purchases, and check payment status.
          </p>
          <Link
            to="/login"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-black px-6 py-3 text-xs font-medium tracking-widest text-white uppercase hover:bg-gray-800 transition-colors"
          >
            <span>Sign In</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      ) : isLoading && orders.length === 0 ? (
        <div className="flex flex-col gap-5">
          {Array.from({ length: 3 }).map((_, index) => (
            <OrderCardSkeleton key={index} />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="my-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-[#faf9f7] py-16 px-6 text-center">
          <p className="text-lg font-medium text-gray-900">No orders yet</p>
          <p className="mt-1.5 text-sm text-gray-500 max-w-sm">
            Once you place an order, you can track its progress here in real time.
          </p>
          <Link
            to="/collection"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-black px-6 py-3 text-xs font-medium tracking-widest text-white uppercase hover:bg-gray-800 transition-colors"
          >
            <span>Start Shopping</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {orders.map((order, orderIndex) => {
            const currentStep = ORDER_STEPS.indexOf(order.status);
            const activeStepIndex = currentStep === -1 ? 0 : currentStep;
            const formattedDate = new Date(order.date).toLocaleDateString(
              undefined,
              { year: "numeric", month: "short", day: "numeric" }
            );
            const isRefreshing = refreshingId === order._id;

            return (
              <RevealCard
                key={order._id || orderIndex}
                immediate={orderIndex < 2}
                delayMs={(orderIndex % 3) * 60}
              >
                <article className="rounded-2xl border border-gray-200 bg-white overflow-hidden hover:border-gray-300 transition-colors">
                  {/* Order Header */}
                  <div className="bg-[#faf9f7] border-b border-gray-200 px-5 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
                      <div>
                        <span className="text-gray-400 block text-[11px] uppercase tracking-wider">
                          Order Placed
                        </span>
                        <span className="font-medium text-gray-800">
                          {formattedDate}
                        </span>
                      </div>

                      <div>
                        <span className="text-gray-400 block text-[11px] uppercase tracking-wider">
                          Total
                        </span>
                        <span className="font-semibold text-gray-900">
                          {currency}
                          {order.amount}
                        </span>
                      </div>

                      <div>
                        <span className="text-gray-400 block text-[11px] uppercase tracking-wider">
                          Payment
                        </span>
                        <span className="font-medium text-gray-800 uppercase">
                          {order.paymentMethod}
                        </span>
                        <span
                          className={`ml-2 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${
                            order.payment
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {order.payment ? "Paid" : "Pending"}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-3">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${getStatusBadgeStyle(
                          order.status
                        )}`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${getDotColor(
                            order.status
                          )}`}
                        />
                        {order.status}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          loadOrdersData({
                            showToast: true,
                            orderId: order._id,
                          })
                        }
                        disabled={isRefreshing}
                        className="rounded-md border border-gray-300 bg-white px-3.5 py-1.5 text-xs font-medium text-gray-700 hover:border-black hover:text-black disabled:opacity-50 transition-colors cursor-pointer"
                      >
                        {isRefreshing ? "Checking..." : "Track Order"}
                      </button>
                    </div>
                  </div>

                  {/* Delivery Progress Bar */}
                  <div className="px-5 pt-4 pb-2 border-b border-gray-100">
                    <div className="grid grid-cols-5 gap-1.5">
                      {ORDER_STEPS.map((step, stepIndex) => {
                        const completed = stepIndex <= activeStepIndex;
                        return (
                          <div key={step} className="flex flex-col gap-1.5">
                            <div
                              className={`h-1.5 rounded-full transition-colors duration-300 ${
                                completed ? "bg-black" : "bg-gray-200"
                              }`}
                            />
                            <span
                              className={`text-[10px] sm:text-[11px] truncate ${
                                completed
                                  ? "font-medium text-gray-800"
                                  : "text-gray-400"
                              }`}
                            >
                              {step}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="divide-y divide-gray-100 px-5">
                    {order.items.map((item, itemIndex) => (
                      <div
                        key={`${item._id || itemIndex}-${item.size}`}
                        className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-4 min-w-0">
                          <Link
                            to={item._id ? `/product/${item._id}` : "/collection"}
                            className="shrink-0"
                          >
                            <OptimizedImage
                              src={item.image?.[0]}
                              alt={item.name}
                              width={200}
                              srcSetWidths={[160, 300]}
                              containerClassName="w-16 sm:w-20 aspect-[3/4] rounded-lg"
                              className="w-full h-full object-cover object-top"
                            />
                          </Link>

                          <div className="min-w-0">
                            <Link
                              to={item._id ? `/product/${item._id}` : "/collection"}
                              className="text-sm sm:text-base font-medium text-gray-900 hover:underline underline-offset-4 line-clamp-1"
                            >
                              {item.name}
                            </Link>
                            <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs sm:text-sm text-gray-600">
                              <span className="font-medium text-gray-800">
                                {currency}
                                {item.price ?? order.amount}
                              </span>
                              <span className="rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
                                Size: {item.size}
                              </span>
                              <span>Qty: {item.quantity}</span>
                            </div>
                          </div>
                        </div>

                        {item.price != null && (
                          <p className="text-sm font-semibold text-gray-900 sm:text-right shrink-0">
                            {currency}
                            {item.price * item.quantity}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Shipping Destination Footer */}
                  {order.address && (
                    <div className="bg-gray-50/60 border-t border-gray-100 px-5 py-3 text-xs text-gray-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-medium text-gray-700">
                        Delivering to:
                      </span>
                      <span>
                        {[
                          [order.address.firstName, order.address.lastName]
                            .filter(Boolean)
                            .join(" "),
                          order.address.street,
                          order.address.city,
                          order.address.state,
                          order.address.zipcode,
                        ]
                          .filter(Boolean)
                          .join(", ")}
                      </span>
                    </div>
                  )}
                </article>
              </RevealCard>
            );
          })}
        </div>
      )}

      <ScrollToTopButton />
    </div>
  );
}

export default Orders;
