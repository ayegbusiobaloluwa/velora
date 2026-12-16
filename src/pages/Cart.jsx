import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiMinus,
  FiPlus,
  FiTrash2,
  FiArrowLeft,
  FiArrowRight,
  FiShoppingBag,
  FiLock,
} from "react-icons/fi";

import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
    clearCart,
    cartTotal,
  } = useCart();

  const { showToast } = useToast();

  const shipping = cartTotal >= 100 ? 0 : 10;
  const grandTotal = cartTotal + shipping;

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const remainingForFreeShipping = Math.max(100 - cartTotal, 0);

  const shippingProgress = Math.min((cartTotal / 100) * 100, 100);

  const handleClearCart = () => {
    clearCart();

    showToast({
      message: "Your cart has been cleared.",
      type: "info",
    });
  };

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white">
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-24">

        {/* Header */}
        <section className="mb-12">

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition"
          >
            <FiArrowLeft />
            Continue Shopping
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mt-10">

            <div>
              <p className="text-sm uppercase tracking-[5px] text-gray-500 dark:text-gray-400">
                Your Selection
              </p>

              <h1 className="text-4xl md:text-5xl font-bold mt-3">
                Shopping Cart
              </h1>

              {cartItems.length > 0 && (
                <p className="text-gray-500 dark:text-gray-400 mt-4">
                  {totalItems}{" "}
                  {totalItems === 1 ? "item" : "items"} in your cart
                </p>
              )}
            </div>

            {cartItems.length > 0 && (
              <button
                type="button"
                onClick={handleClearCart}
                className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-red-500 transition"
              >
                <FiTrash2 />
                Clear Cart
              </button>
            )}

          </div>

        </section>

        {/* Empty Cart */}
        {cartItems.length === 0 ? (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="min-h-[450px] flex items-center justify-center border border-gray-200 dark:border-gray-800 rounded-3xl px-6"
          >
            <div className="text-center max-w-md">

              <div className="w-24 h-24 mx-auto rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
                <FiShoppingBag
                  size={34}
                  className="text-gray-500"
                />
              </div>

              <h2 className="text-3xl font-bold mt-7">
                Your Cart Is Empty
              </h2>

              <p className="text-gray-500 dark:text-gray-400 mt-4 leading-7">
                You haven't added anything to your cart yet.
                Explore our collection and find something you'll love.
              </p>

              <Link
                to="/shop"
                className="inline-flex items-center gap-2 mt-8 bg-black dark:bg-white text-white dark:text-black px-7 py-4 rounded-full font-medium hover:opacity-80 transition"
              >
                Explore Collection
                <FiArrowRight />
              </Link>

            </div>
          </motion.section>
        ) : (
          <div className="grid lg:grid-cols-[1fr_390px] gap-10">

            {/* Cart Items */}
            <section className="space-y-5">

              {cartItems.map((item, index) => (

                <motion.article
                  key={`${item.id}-${item.size}-${item.color}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.05,
                  }}
                  className="border border-gray-200 dark:border-gray-800 rounded-3xl p-5 md:p-6"
                >
                  <div className="flex flex-col sm:flex-row gap-5">

                    {/* Product Image */}
                    <Link
                      to={`/product/${item.id}`}
                      className="shrink-0 group"
                    >
                      <div className="overflow-hidden rounded-2xl">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full sm:w-36 h-52 sm:h-36 object-cover group-hover:scale-105 transition duration-500"
                        />
                      </div>
                    </Link>

                    {/* Product Content */}
                    <div className="flex-1 flex flex-col">

                      <div className="flex justify-between gap-4">

                        <div>
                          <p className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">
                            {item.category}
                          </p>

                          <Link to={`/product/${item.id}`}>
                            <h2 className="text-xl font-semibold mt-1 hover:opacity-60 transition">
                              {item.name}
                            </h2>
                          </Link>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(
                              item.id,
                              item.size,
                              item.color
                            )
                          }
                          className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition"
                          aria-label={`Remove ${item.name}`}
                        >
                          <FiTrash2 size={18} />
                        </button>

                      </div>

                      {/* Options */}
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

                      </div>

                      {/* Bottom */}
                      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mt-6">

                        {/* Quantity */}
                        <div>

                          <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                            Quantity
                          </p>

                          <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-xl w-fit overflow-hidden">

                            <button
                              type="button"
                              onClick={() =>
                                decreaseQty(
                                  item.id,
                                  item.size,
                                  item.color
                                )
                              }
                              disabled={item.quantity <= 1}
                              className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition disabled:opacity-30 disabled:cursor-not-allowed"
                              aria-label="Decrease quantity"
                            >
                              <FiMinus size={15} />
                            </button>

                            <span className="w-10 text-center font-medium">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                increaseQty(
                                  item.id,
                                  item.size,
                                  item.color
                                )
                              }
                              disabled={
                                item.quantity >= item.stock
                              }
                              className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition disabled:opacity-30 disabled:cursor-not-allowed"
                              aria-label="Increase quantity"
                            >
                              <FiPlus size={15} />
                            </button>

                          </div>

                          <p className="text-xs text-gray-400 mt-2">
                            {item.stock} available
                          </p>

                        </div>

                        {/* Price */}
                        <div className="sm:text-right">

                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            ${Number(item.price).toFixed(2)} each
                          </p>

                          <p className="text-xl font-bold mt-1">
                            $
                            {(
                              Number(item.price) * item.quantity
                            ).toFixed(2)}
                          </p>

                        </div>

                      </div>

                    </div>
                  </div>
                </motion.article>

              ))}

              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-sm font-medium hover:opacity-60 transition pt-3"
              >
                <FiArrowLeft />
                Continue Shopping
              </Link>

            </section>

            {/* Order Summary */}
            <aside className="lg:sticky lg:top-28 h-fit">

              <div className="border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-8">

                <h2 className="text-2xl font-semibold">
                  Order Summary
                </h2>

                {/* Free Shipping Progress */}
                <div className="mt-7 p-4 rounded-2xl bg-gray-100 dark:bg-gray-900">

                  {shipping === 0 ? (
                    <p className="text-sm font-medium">
                      ✓ You've unlocked free shipping.
                    </p>
                  ) : (
                    <>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Add{" "}
                        <span className="font-semibold text-gray-900 dark:text-white">
                          ${remainingForFreeShipping.toFixed(2)}
                        </span>{" "}
                        more for free shipping.
                      </p>

                      <div className="h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full mt-4 overflow-hidden">
                        <div
                          className="h-full bg-black dark:bg-white rounded-full transition-all duration-500"
                          style={{
                            width: `${shippingProgress}%`,
                          }}
                        />
                      </div>
                    </>
                  )}

                </div>

                {/* Totals */}
                <div className="space-y-5 mt-8">

                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Subtotal</span>

                    <span className="font-medium text-gray-900 dark:text-white">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Shipping</span>

                    <span className="font-medium text-gray-900 dark:text-white">
                      {shipping === 0
                        ? "FREE"
                        : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="border-t border-gray-200 dark:border-gray-800 pt-5 flex justify-between">

                    <span className="text-lg font-semibold">
                      Total
                    </span>

                    <span className="text-2xl font-bold">
                      ${grandTotal.toFixed(2)}
                    </span>

                  </div>

                </div>

                {/* Checkout */}
                <Link
                  to="/checkout"
                  className="flex items-center justify-center gap-2 w-full mt-7 bg-black dark:bg-white text-white dark:text-black py-4 rounded-full font-medium hover:opacity-80 transition"
                >
                  Proceed to Checkout
                  <FiArrowRight />
                </Link>

                {/* Security */}
                <div className="flex items-center justify-center gap-2 mt-5 text-xs text-gray-500 dark:text-gray-400">
                  <FiLock />
                  Secure checkout
                </div>

              </div>

              {/* Payment Note */}
              <div className="mt-5 text-center">
                <p className="text-xs text-gray-400">
                  Your payment and personal information are protected.
                </p>
              </div>

            </aside>

          </div>
        )}

      </div>
    </main>
  );
};

export default Cart;