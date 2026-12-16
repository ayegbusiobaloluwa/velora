import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiLock,
  FiMapPin,
  FiShoppingBag,
} from "react-icons/fi";

import { useCart } from "../context/CartContext";
import { useOrders } from "../context/useOrders";
import { useToast } from "../context/ToastContext";

const Checkout = () => {
  const {
    cartItems,
    cartTotal,
    clearCart,
  } = useCart();

  const { createOrder } = useOrders();
  const { showToast } = useToast();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "Nigeria",
  });

  const [placingOrder, setPlacingOrder] = useState(false);

  const shipping = cartTotal >= 100 ? 0 : 10;
  const total = cartTotal + shipping;

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0 || placingOrder) {
      return;
    }

    setPlacingOrder(true);

    try {
      const newOrder = await createOrder({
        items: cartItems,
        customer: formData,
        subtotal: cartTotal,
        shipping,
        total,
      });

      clearCart();
      showToast({
        message: `Order placed successfully • ${newOrder.id}`,
        type: "success",
        duration: 2500,
      });
      navigate(`/orders/${newOrder.id}`);
    } catch (error) {
      showToast({
        message: error.message,
        type: "error",
        duration: 4000,
      });
    } finally {
      setPlacingOrder(false);
    }
  };

  /* Empty Cart */
  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white flex items-center justify-center px-6 py-32">

        <div className="text-center max-w-md">

          <div className="w-24 h-24 mx-auto rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
            <FiShoppingBag
              size={34}
              className="text-gray-500"
            />
          </div>

          <h1 className="text-4xl font-bold mt-7">
            Your Cart Is Empty
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-4 leading-7">
            Add some products to your cart before continuing
            to checkout.
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 mt-8 bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-full font-medium hover:opacity-80 transition"
          >
            Continue Shopping
            <FiArrowRight />
          </Link>

        </div>

      </main>
    );
  }

  const inputClass =
    "w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-xl px-4 py-4 outline-none focus:border-black dark:focus:border-white focus:ring-1 focus:ring-black dark:focus:ring-white transition";

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white">

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-24">

        {/* Header */}
        <section className="mb-12">

          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition"
          >
            <FiArrowLeft />
            Back to Cart
          </Link>

          <div className="mt-10">

            <p className="text-sm uppercase tracking-[5px] text-gray-500 dark:text-gray-400">
              Secure Checkout
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mt-3">
              Complete Your Order
            </h1>

            <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-xl leading-7">
              Enter your delivery details and review your order
              before completing your purchase.
            </p>

          </div>

        </section>

        <form
          onSubmit={handleSubmit}
          className="grid lg:grid-cols-[1fr_390px] gap-10"
        >

          {/* LEFT */}
          <div className="space-y-8">

            {/* Shipping Information */}
            <section className="border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-8">

              <div className="flex items-start gap-4 mb-8">

                <div className="w-11 h-11 rounded-2xl bg-gray-100 dark:bg-gray-900 flex items-center justify-center shrink-0">
                  <FiMapPin />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[3px] text-gray-500 dark:text-gray-400">
                    Step 01
                  </p>

                  <h2 className="text-2xl font-bold mt-1">
                    Shipping Information
                  </h2>

                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                    Where should we deliver your order?
                  </p>
                </div>

              </div>

              <div className="grid sm:grid-cols-2 gap-5">

                {/* First Name */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    First Name
                  </label>

                  <input
                    type="text"
                    name="firstName"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    autoComplete="given-name"
                    className={inputClass}
                  />
                </div>

                {/* Last Name */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Last Name
                  </label>

                  <input
                    type="text"
                    name="lastName"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    autoComplete="family-name"
                    className={inputClass}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    className={inputClass}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="+234 800 000 0000"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    autoComplete="tel"
                    className={inputClass}
                  />
                </div>

                {/* Address */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium mb-2">
                    Street Address
                  </label>

                  <input
                    type="text"
                    name="address"
                    placeholder="Enter your street address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    autoComplete="street-address"
                    className={inputClass}
                  />
                </div>

                {/* City */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    placeholder="Lagos"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    autoComplete="address-level2"
                    className={inputClass}
                  />
                </div>

                {/* State */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    State
                  </label>

                  <input
                    type="text"
                    name="state"
                    placeholder="Lagos State"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    autoComplete="address-level1"
                    className={inputClass}
                  />
                </div>

                {/* Country */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium mb-2">
                    Country
                  </label>

                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    autoComplete="country-name"
                    className={inputClass}
                  />
                </div>

              </div>

            </section>

            {/* Payment */}
            <section className="border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-8">

              <div className="flex items-start gap-4 mb-8">

                <div className="w-11 h-11 rounded-2xl bg-gray-100 dark:bg-gray-900 flex items-center justify-center shrink-0">
                  <FiLock />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[3px] text-gray-500 dark:text-gray-400">
                    Step 02
                  </p>

                  <h2 className="text-2xl font-bold mt-1">
                    Payment Method
                  </h2>

                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                    Choose how you'd like to complete your purchase.
                  </p>
                </div>

              </div>

              <div className="border border-black dark:border-white rounded-2xl p-5">

                <label className="flex items-start gap-4 cursor-pointer">

                  <input
                    type="radio"
                    name="payment"
                    value="online"
                    defaultChecked
                    className="mt-1 accent-black dark:accent-white"
                  />

                  <div className="flex-1">

                    <div className="flex items-center justify-between gap-4">

                      <span className="font-semibold">
                        Pay securely online
                      </span>

                      <FiLock size={16} />

                    </div>

                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 leading-6">
                      Secure online payment will be available when
                      a payment gateway is connected to VELORA.
                    </p>

                  </div>

                </label>

              </div>

              <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mt-5">
                <FiLock />
                Your payment information is securely protected.
              </div>

            </section>

          </div>

          {/* RIGHT — ORDER SUMMARY */}
          <aside>

            <div className="border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-8 lg:sticky lg:top-28">

              <div className="flex items-center justify-between gap-4 mb-7">

                <h2 className="text-2xl font-bold">
                  Your Order
                </h2>

                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {totalItems}{" "}
                  {totalItems === 1 ? "item" : "items"}
                </span>

              </div>

              {/* Products */}
              <div className="space-y-5 max-h-[420px] overflow-y-auto pr-1">

                {cartItems.map((item) => (

                  <div
                    key={`${item.id}-${item.size}-${item.color}`}
                    className="flex gap-4"
                  >

                    <div className="relative shrink-0">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-xl"
                      />

                      <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-black dark:bg-white text-white dark:text-black text-xs flex items-center justify-center font-medium">
                        {item.quantity}
                      </span>

                    </div>

                    <div className="flex-1 min-w-0">

                      <h3 className="font-semibold truncate">
                        {item.name}
                      </h3>

                      {item.size && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Size: {item.size}
                        </p>
                      )}

                      {item.color && (
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Color: {item.color}
                        </p>
                      )}

                      <p className="font-medium mt-2">
                        $
                        {(
                          Number(item.price) * item.quantity
                        ).toFixed(2)}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

              {/* Totals */}
              <div className="border-t border-gray-200 dark:border-gray-700 mt-7 pt-6 space-y-4">

                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">
                    Subtotal
                  </span>

                  <span className="font-medium">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">
                    Shipping
                  </span>

                  <span className="font-medium">
                    {shipping === 0
                      ? "FREE"
                      : `$${shipping.toFixed(2)}`}
                  </span>
                </div>

                {shipping === 0 && (
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900 rounded-xl p-3">
                    <FiCheck />
                    Free shipping applied
                  </div>
                )}

                <div className="border-t border-gray-200 dark:border-gray-700 pt-5 flex justify-between items-center">

                  <span className="text-lg font-semibold">
                    Total
                  </span>

                  <span className="text-2xl font-bold">
                    ${total.toFixed(2)}
                  </span>

                </div>

              </div>

              {/* Place Order */}
              <button
                type="submit"
                disabled={placingOrder}
                className="w-full mt-8 inline-flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black py-5 rounded-full font-medium hover:opacity-80 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {placingOrder ? (
                  <>
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Processing Order...
                  </>
                ) : (
                  <>
                    Place Order
                    <FiArrowRight />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-500 dark:text-gray-400 mt-5">
                <FiLock />
                Secure checkout
              </div>

              <p className="text-xs text-center text-gray-400 mt-3 leading-relaxed">
                By placing your order, you agree to our terms
                and conditions.
              </p>

            </div>

          </aside>

        </form>

      </div>

    </main>
  );
};

export default Checkout;