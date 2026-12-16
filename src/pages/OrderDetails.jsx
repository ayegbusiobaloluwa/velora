import { Link, useParams } from "react-router-dom";
import { useOrders } from "../context/useOrders";

import {
  FiCheck,
  FiArrowLeft,
  FiPackage,
  FiMapPin,
  FiMail,
  FiPhone,
  FiCalendar,
} from "react-icons/fi";

const statuses = [
  "Ordered",
  "Processing",
  "Shipped",
  "Delivered",
];

const OrderDetails = () => {
  const { id } = useParams();

  const {
    orders,
    ordersLoading,
    ordersError,
    loadOrders,
    updateOrderStatus,
  } = useOrders();

  const order = orders.find(
    (item) => item.id === id
  );

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatPrice = (price) => {
    return `$${Number(price).toFixed(2)}`;
  };

  const currentStatusIndex = statuses.indexOf(
    order?.status
  );

  const handleStatusChange = (event) => {
    updateOrderStatus(
      order.id,
      event.target.value
    );
  };

  if (ordersLoading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-white px-6 pt-24 text-gray-500 dark:bg-gray-950">
        <p role="status">Loading your order...</p>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white flex items-center justify-center px-6 py-32">
        <div className="text-center max-w-md">

          <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center mb-6">
            <FiPackage size={30} />
          </div>

          <h1 className="text-3xl font-bold">
            {ordersError ? "Unable to load order" : "Order Not Found"}
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-4 leading-relaxed">
            {ordersError ||
              "We couldn't find the order you're looking for. It may have been removed or the order number may be incorrect."}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {ordersError && (
              <button
                type="button"
                onClick={loadOrders}
                className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-7 py-4 font-medium transition hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-900"
              >
                Try again
              </button>
            )}
            <Link
              to="/orders"
              className="inline-flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-7 py-4 rounded-full font-medium hover:opacity-80 transition"
            >
              <FiArrowLeft />
              Back to Orders
            </Link>
          </div>

        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white px-6 py-32">

      <div className="max-w-6xl mx-auto">

      {ordersError && (
        <p
          role="alert"
          className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200"
        >
          {ordersError}
        </p>
      )}

        {/* Back */}
        <Link
          to="/orders"
          className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition mb-8"
        >
          <FiArrowLeft />
          Back to Orders
        </Link>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">

          <div>

            <p className="text-xs uppercase tracking-[4px] text-gray-500 dark:text-gray-400">
              Order Details
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mt-3">
              #{order.id}
            </h1>

            <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-gray-500 dark:text-gray-400">

              <span className="inline-flex items-center gap-2">
                <FiCalendar />
                {formatDate(order.date)}
              </span>

              <span>•</span>

              <span>
                {order.items.length}{" "}
                {order.items.length === 1
                  ? "product"
                  : "products"}
              </span>

            </div>

          </div>

          {/* Current Status */}
          <div className="flex items-center gap-3">

            <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-yellow-100 text-yellow-700 dark:bg-yellow-950/50 dark:text-yellow-400 font-medium">
              <FiCheck />
              {order.status}
            </span>

          </div>

        </div>

        {/* Order Status */}
        <div className="border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-8 mb-8">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center">
                <FiPackage />
              </div>

              <div>
                <h2 className="font-semibold">
                  Order Status
                </h2>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Update the current status of this order.
                </p>
              </div>

            </div>

            {/* Status Dropdown */}
            <div className="w-full md:w-64">

              <label
                htmlFor="order-status"
                className="block text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2"
              >
                Current Status
              </label>

              <select
                id="order-status"
                value={order.status}
                onChange={handleStatusChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-medium outline-none focus:ring-2 focus:ring-black dark:focus:ring-white cursor-pointer"
              >
                {statuses.map((status) => (
                  <option
                    key={status}
                    value={status}
                  >
                    {status}
                  </option>
                ))}
              </select>

            </div>

          </div>

          {/* Status Progress */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

            {statuses.map((status, index) => {

              const isCompleted =
                index <= currentStatusIndex;

              const isCurrent =
                index === currentStatusIndex;

              return (
                <div key={status}>

                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      isCompleted
                        ? "bg-black dark:bg-white"
                        : "bg-gray-200 dark:bg-gray-800"
                    }`}
                  />

                  <div className="flex items-center gap-2 mt-3">

                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs transition-all ${
                        isCompleted
                          ? "bg-black text-white dark:bg-white dark:text-black"
                          : "bg-gray-200 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
                      }`}
                    >
                      {isCompleted ? (
                        <FiCheck size={13} />
                      ) : (
                        index + 1
                      )}
                    </div>

                    <p
                      className={`text-xs font-medium ${
                        isCurrent
                          ? "text-gray-900 dark:text-white"
                          : "text-gray-500 dark:text-gray-400"
                      }`}
                    >
                      {status}
                    </p>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

        {/* Products */}
        <div className="border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden">

          <div className="p-6 md:p-8 border-b border-gray-200 dark:border-gray-800">

            <div className="flex items-center justify-between gap-4">

              <div>
                <p className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">
                  Your Purchase
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  Order Items
                </h2>
              </div>

              <FiPackage size={24} />

            </div>

          </div>

          <div className="divide-y divide-gray-200 dark:divide-gray-800">

            {order.items.map((item) => (

              <div
                key={`${order.id}-${item.id}-${item.size}-${item.color}`}
                className="p-6 md:p-8"
              >

                <div className="flex flex-col sm:flex-row gap-5">

                  <Link
                    to={`/product/${item.id}`}
                    className="shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full sm:w-32 h-40 sm:h-32 object-cover rounded-2xl hover:opacity-80 transition"
                    />
                  </Link>

                  <div className="flex-1">

                    <div className="flex flex-col md:flex-row md:justify-between gap-3">

                      <div>

                        <Link to={`/product/${item.id}`}>
                          <h3 className="text-xl font-semibold hover:opacity-60 transition">
                            {item.name}
                          </h3>
                        </Link>

                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                          {item.category}
                        </p>

                      </div>

                      <p className="text-xl font-bold">
                        {formatPrice(
                          Number(item.price) *
                            item.quantity
                        )}
                      </p>

                    </div>

                    <div className="flex flex-wrap gap-2 mt-5">

                      {item.size && (
                        <span className="text-sm bg-gray-100 dark:bg-gray-900 px-4 py-2 rounded-full">
                          Size: {item.size}
                        </span>
                      )}

                      {item.color && (
                        <span className="text-sm bg-gray-100 dark:bg-gray-900 px-4 py-2 rounded-full">
                          Color: {item.color}
                        </span>
                      )}

                      <span className="text-sm bg-gray-100 dark:bg-gray-900 px-4 py-2 rounded-full">
                        Quantity: {item.quantity}
                      </span>

                    </div>

                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                      {formatPrice(item.price)} each
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* Information Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mt-8">

          {/* Shipping Information */}
          <div className="border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-8">

            <div className="flex items-center gap-3 mb-6">

              <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
                <FiMapPin />
              </div>

              <div>
                <h2 className="text-xl font-semibold">
                  Shipping Information
                </h2>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Delivery address
                </p>
              </div>

            </div>

            <div className="space-y-2 text-gray-500 dark:text-gray-400">

              <p className="text-gray-900 dark:text-white font-semibold">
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

            </div>

            <div className="border-t border-gray-200 dark:border-gray-800 mt-6 pt-6 space-y-3">

              <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                <FiPhone />
                <span>
                  {order.customer.phone}
                </span>
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                <FiMail />
                <span className="break-all">
                  {order.customer.email}
                </span>
              </div>

            </div>

          </div>

          {/* Order Summary */}
          <div className="border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-8">

            <h2 className="text-xl font-semibold mb-7">
              Order Summary
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">
                  Subtotal
                </span>

                <span className="font-medium">
                  {formatPrice(order.subtotal)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">
                  Shipping
                </span>

                <span className="font-medium">
                  {Number(order.shipping) === 0
                    ? "FREE"
                    : formatPrice(order.shipping)}
                </span>
              </div>

              {Number(order.shipping) === 0 && (
                <div className="bg-gray-100 dark:bg-gray-900 rounded-xl p-4 text-sm">
                  ✓ Free shipping applied
                </div>
              )}

              <div className="border-t border-gray-200 dark:border-gray-800 pt-5 flex items-center justify-between">

                <span className="text-lg font-semibold">
                  Total
                </span>

                <span className="text-2xl font-bold">
                  {formatPrice(order.total)}
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">

          <Link
            to="/orders"
            className="inline-flex items-center justify-center gap-2 border border-gray-300 dark:border-gray-700 px-8 py-4 rounded-full font-medium hover:bg-gray-100 dark:hover:bg-gray-900 transition"
          >
            <FiArrowLeft />
            Back to Orders
          </Link>

          <Link
            to="/shop"
            className="inline-flex items-center justify-center bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-full font-medium hover:opacity-80 transition"
          >
            Continue Shopping
          </Link>

        </div>

      </div>

    </main>
  );
};

export default OrderDetails;