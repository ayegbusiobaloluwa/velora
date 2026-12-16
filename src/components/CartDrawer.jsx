import { FiX, FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const CartDrawer = ({ open, setOpen }) => {
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
    cartTotal,
  } = useCart();

  return (
    <>
      {/* Overlay */}
      {open && (
        <button
          type="button"
          aria-label="Close shopping cart"
          className="fixed inset-0 z-40 cursor-default bg-black/50"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        role={open ? "dialog" : undefined}
        aria-modal={open ? "true" : undefined}
        aria-labelledby="cart-drawer-title"
        aria-hidden={!open}
        inert={!open}
        className={`fixed top-0 right-0 h-full w-[420px] max-w-full bg-white dark:bg-gray-900 text-gray-900 dark:text-white z-50 shadow-2xl transition-transform duration-300 flex flex-col ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b dark:border-gray-700">
          <div>
            <p className="text-sm uppercase tracking-[3px] text-gray-500 dark:text-gray-400">
              Your Bag
            </p>

            <h2 id="cart-drawer-title" className="text-2xl font-bold mt-1">
              Shopping Cart
            </h2>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            aria-label="Close shopping cart"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <p className="text-xl font-semibold">
                Your cart is empty
              </p>

              <p className="text-gray-500 dark:text-gray-400 mt-2">
                Add something beautiful to your bag.
              </p>

              <Link
                to="/shop"
                onClick={() => setOpen(false)}
                className="mt-6 bg-black text-white px-7 py-3 rounded-full hover:bg-gray-800 transition"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-7">
              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.size}-${item.color}`}
                  className="flex gap-4"
                >
                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-28 object-cover rounded-xl"
                  />

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">

                    <div className="flex justify-between gap-3">
                      <h3 className="font-semibold truncate">
                        {item.name}
                      </h3>

                      <button
                        onClick={() => removeFromCart(item.id, item.size, item.color)}
                        className="text-gray-400 hover:text-red-500 transition"
                        aria-label="Remove product"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </div>

                    {/* Size */}
                    {item.size && item.size !== "Default" && (
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Size: {item.size}
                      </p>
                    )}

                    {/* Color */}
                    {item.color && item.color !== "Default" && (
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Color: {item.color}
                      </p>
                    )}

                    {/* Price */}
                    <p className="font-semibold mt-2">
                      ${Number(item.price).toFixed(2)}
                    </p>

                    {/* Quantity */}
                    <div className="flex items-center gap-3 mt-4">

                      <button
                        onClick={() => decreaseQty(item.id, item.size, item.color)}
                        className="w-8 h-8 border rounded-full flex items-center justify-center hover:bg-black hover:text-white transition dark:border-gray-600"
                      >
                        <FiMinus size={14} />
                      </button>

                      <span className="font-medium min-w-[20px] text-center">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQty(item.id, item.size, item.color)}
                        className="w-8 h-8 border rounded-full flex items-center justify-center hover:bg-black hover:text-white transition dark:border-gray-600"
                      >
                        <FiPlus size={14} />
                      </button>

                    </div>

                    {/* Item Total */}
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
                      Item total: $
                      {(
                        item.price * item.quantity
                      ).toFixed(2)}
                    </p>

                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Summary */}
        {cartItems.length > 0 && (
          <div className="border-t dark:border-gray-700 p-6">

            <div className="flex justify-between text-lg mb-2">
              <span className="text-gray-500 dark:text-gray-400">
                Subtotal
              </span>

              <span className="font-semibold">
                ${cartTotal.toFixed(2)}
              </span>
            </div>

            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
              Shipping and taxes are calculated at checkout.
            </p>

            <Link
              to="/checkout"
              onClick={() => setOpen(false)}
              className="block text-center w-full bg-black text-white py-4 rounded-full hover:bg-gray-800 transition font-medium"
            >
              Proceed to Checkout
            </Link>

            <button
              onClick={() => setOpen(false)}
              className="w-full mt-3 border py-4 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              Continue Shopping
            </button>

          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;