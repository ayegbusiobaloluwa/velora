import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiPackage,
  FiMapPin,
  FiCalendar,
} from "react-icons/fi";

import { useOrders } from "../context/useOrders";

const statuses = [
  "Ordered",
  "Processing",
  "Shipped",
  "Delivered",
];

const Orders = () => {
  const {
    orders,
    ordersLoading,
    ordersError,
    loadOrders,
    updateOrderStatus,
  } = useOrders();

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getItemCount = (items) => {
    return items.reduce(
      (total, item) => total + item.quantity,
      0
    );
  };

  const handleStatusChange = (orderId, status) => {
    updateOrderStatus(orderId, status);
  };

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white">
      <section className="max-w-7xl mx-auto px-6 py-32">

        {/* Header */}
        <div className="mb-12">

          <p className="uppercase tracking-[5px] text-gray-500 dark:text-gray-400 text-sm">
            Your Account
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-3">
            My Orders
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-xl">
            View your previous purchases, order status and
            delivery information.
          </p>

        </div>

        {ordersError && (
          <div
            role="alert"
            className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200"
          >
            <p>{ordersError}</p>
            <button
              type="button"
              onClick={loadOrders}
              className="font-semibold underline underline-offset-2"
            >
              Try again
            </button>
          </div>
        )}

        {ordersLoading ? (
          <p role="status" className="py-16 text-center text-gray-500">
            Loading your orders...
          </p>
        ) : orders.length === 0 && !ordersError ? (
          <div className="min-h-[450px] flex flex-col items-center justify-center text-center border border-gray-200 dark:border-gray-800 rounded-3xl px-6">

            <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center mb-6">
              <FiPackage size={30} />
            </div>

            <h2 className="text-3xl font-bold">
              No orders yet
            </h2>

            <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-md">
              You haven't placed an order yet. Explore our
              collection and find something you'll love.
            </p>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 mt-8 bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-full font-medium hover:opacity-80 transition"
            >
              Start Shopping
              <FiArrowRight />
            </Link>

          </div>
        ) : orders.length > 0 ? (

          <div className="space-y-8">

            {orders.map((order) => {

              const itemCount = getItemCount(order.items);

              return (
                <article
                  key={order.id}
                  className="border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden"
                >

                  {/* Order Header */}
                  <div className="p-6 md:p-8 bg-gray-50 dark:bg-gray-900">

                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                      {/* Order ID */}
                      <div>
                        <p className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">
                          Order Number
                        </p>

                        <h2 className="text-xl font-bold mt-1">
                          {order.id}
                        </h2>
                      </div>

                      {/* Date */}
                      <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center">
                          <FiCalendar />
                        </div>

                        <div>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Order Date
                          </p>

                          <p className="font-medium">
                            {formatDate(order.date)}
                          </p>
                        </div>

                      </div>

                      {/* Items */}
                      <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center">
                          <FiPackage />
                        </div>

                        <div>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Items
                          </p>

                          <p className="font-medium">
                            {itemCount}{" "}
                            {itemCount === 1 ? "item" : "items"}
                          </p>
                        </div>

                      </div>
{/* Status Dropdown */}
<div>
  <label
    htmlFor={`status-${order.id}`}
    className="block text-xs text-gray-500 dark:text-gray-400 mb-2"
  >
    Order Status
  </label>

  <select
    id={`status-${order.id}`}
    value={order.status}
    onChange={(e) =>
      handleStatusChange(order.id, e.target.value)
    }
    className={`min-w-[170px] px-4 py-2.5 rounded-full border text-sm font-semibold outline-none cursor-pointer transition-all duration-300 ${
      order.status === "Ordered"
        ? "bg-yellow-100 text-yellow-700 border-yellow-300 dark:bg-yellow-950/50 dark:text-yellow-400 dark:border-yellow-800"
        : order.status === "Processing"
        ? "bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-950/50 dark:text-blue-400 dark:border-blue-800"
        : order.status === "Shipped"
        ? "bg-purple-100 text-purple-700 border-purple-300 dark:bg-purple-950/50 dark:text-purple-400 dark:border-purple-800"
        : order.status === "Delivered"
        ? "bg-green-100 text-green-700 border-green-300 dark:bg-green-950/50 dark:text-green-400 dark:border-green-800"
        : "bg-gray-100 text-gray-700 border-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700"
    }`}
  >
    {statuses.map((status) => (
      <option key={status} value={status}>
        {status}
      </option>
    ))}
  </select>
</div>
                      {/* Total */}
                      <div>

                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Total
                        </p>

                        <p className="text-xl font-bold mt-1">
                          ${Number(order.total).toFixed(2)}
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* Products */}
                  <div className="p-6 md:p-8">

                    <h3 className="text-lg font-semibold mb-6">
                      Order Items
                    </h3>

                    <div className="space-y-5">

                      {order.items.map((item) => (

                        <div
                          key={`${order.id}-${item.id}-${item.size}-${item.color}`}
                          className="flex flex-col sm:flex-row gap-5 border border-gray-200 dark:border-gray-800 rounded-2xl p-4"
                        >

                          {/* Image */}
                          <Link
                            to={`/product/${item.id}`}
                            className="shrink-0"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full sm:w-28 h-32 sm:h-28 object-cover rounded-xl"
                            />
                          </Link>

                          {/* Details */}
                          <div className="flex-1">

                            <div className="flex flex-col sm:flex-row sm:justify-between gap-3">

                              <div>

                                <Link
                                  to={`/product/${item.id}`}
                                >
                                  <h4 className="font-semibold text-lg hover:opacity-60 transition">
                                    {item.name}
                                  </h4>
                                </Link>

                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                  {item.category}
                                </p>

                              </div>

                              <p className="font-bold">
                                $
                                {(
                                  Number(item.price) *
                                  item.quantity
                                ).toFixed(2)}
                              </p>

                            </div>

                            <div className="flex flex-wrap gap-2 mt-4">

                              {item.size && (
                                <span className="text-xs bg-gray-100 dark:bg-gray-900 px-3 py-1.5 rounded-full">
                                  Size: {item.size}
                                </span>
                              )}

                              {item.color && (
                                <span className="text-xs bg-gray-100 dark:bg-gray-900 px-3 py-1.5 rounded-full">
                                  Color: {item.color}
                                </span>
                              )}

                              <span className="text-xs bg-gray-100 dark:bg-gray-900 px-3 py-1.5 rounded-full">
                                Qty: {item.quantity}
                              </span>

                            </div>

                          </div>

                        </div>

                      ))}

                    </div>

                    {/* Bottom Section */}
                    <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-8">

                      <div className="grid md:grid-cols-2 gap-8">

                        {/* Shipping */}
                        <div>

                          <div className="flex items-center gap-2 mb-4">
                            <FiMapPin />
                            <h3 className="font-semibold">
                              Shipping Address
                            </h3>
                          </div>

                          <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1">

                            <p className="text-gray-900 dark:text-white font-medium">
                              {order.customer.firstName}{" "}
                              {order.customer.lastName}
                            </p>

                            <p>
                              {order.customer.address}
                            </p>

                            <p>
                              {order.customer.city},{" "}
                              {order.customer.state}
                            </p>

                            <p>
                              {order.customer.country}
                            </p>

                            <p className="pt-2">
                              {order.customer.phone}
                            </p>

                          </div>

                        </div>

                        {/* Order Summary */}
                        <div>

                          <h3 className="font-semibold mb-4">
                            Order Summary
                          </h3>

                          <div className="space-y-3 text-sm">

                            <div className="flex justify-between">
                              <span className="text-gray-500 dark:text-gray-400">
                                Subtotal
                              </span>

                              <span>
                                $
                                {Number(
                                  order.subtotal
                                ).toFixed(2)}
                              </span>
                            </div>

                            <div className="flex justify-between">
                              <span className="text-gray-500 dark:text-gray-400">
                                Shipping
                              </span>

                              <span>
                                {Number(order.shipping) === 0
                                  ? "FREE"
                                  : `$${Number(
                                      order.shipping
                                    ).toFixed(2)}`}
                              </span>
                            </div>

                            <div className="border-t border-gray-200 dark:border-gray-800 pt-3 flex justify-between font-bold text-lg">

                              <span>
                                Total
                              </span>

                              <span>
                                $
                                {Number(
                                  order.total
                                ).toFixed(2)}
                              </span>

                            </div>

                          </div>

                        </div>

                      </div>

                      {/* View Details */}
                      <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">

                        <Link
                          to={`/orders/${order.id}`}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black px-7 py-4 rounded-full font-medium hover:opacity-80 transition"
                        >
                          View Order Details
                          <FiArrowRight />
                        </Link>

                      </div>

                    </div>

                  </div>

                </article>
              );
            })}

          </div>
        ) : null}

      </section>
    </main>
  );
};

export default Orders;