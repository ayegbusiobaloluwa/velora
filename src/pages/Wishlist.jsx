import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiHeart,
  FiShoppingBag,
  FiTrash2,
} from "react-icons/fi";
import { FaHeart, FaStar } from "react-icons/fa";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

const Wishlist = () => {
  const { wishlistItems, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleRemove = (product) => {
    toggleWishlist(product);

    showToast({
      message: `${product.name} removed from your wishlist.`,
      type: "info",
    });
  };

  const handleAddToCart = (product) => {
    const defaultSize = product.sizes?.[0] || "";
    const defaultColor = product.colors?.[0] || "";

    addToCart(product, {
      size: defaultSize,
      color: defaultColor,
      quantity: 1,
    });

    showToast({
      message: `${product.name} added to your cart.`,
      type: "success",
    });
  };

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white">
      {/* Header */}
      <section className="border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 pt-32 pb-16">

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition"
          >
            <FiArrowLeft />
            Continue Shopping
          </Link>

          <div className="mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">

            <div>
              <p className="text-sm uppercase tracking-[5px] text-gray-500 dark:text-gray-400">
                Saved For Later
              </p>

              <h1 className="text-5xl md:text-6xl font-bold mt-3">
                My Wishlist
              </h1>

              <p className="text-gray-500 dark:text-gray-400 mt-5 max-w-xl leading-7">
                Keep track of the pieces you love and come back to them
                whenever you're ready.
              </p>
            </div>

            {wishlistItems.length > 0 && (
              <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                <FiHeart />
                <span>
                  {wishlistItems.length}{" "}
                  {wishlistItems.length === 1 ? "item" : "items"} saved
                </span>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* Wishlist */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        {wishlistItems.length === 0 ? (
          /* Empty State */
          <div className="min-h-[450px] flex items-center justify-center">
            <div className="text-center max-w-md">

              <div className="w-24 h-24 mx-auto rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
                <FiHeart
                  size={34}
                  className="text-gray-400 dark:text-gray-500"
                />
              </div>

              <h2 className="text-3xl font-bold mt-7">
                Your Wishlist Is Empty
              </h2>

              <p className="text-gray-500 dark:text-gray-400 mt-4 leading-7">
                Save your favorite VELORA pieces here so you can easily
                find them later.
              </p>

              <Link
                to="/shop"
                className="inline-flex items-center gap-2 mt-8 bg-black dark:bg-white text-white dark:text-black px-7 py-4 rounded-full font-medium hover:opacity-80 transition"
              >
                Explore Collection
                <FiArrowRight />
              </Link>

            </div>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {wishlistItems.map((product, index) => (

              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                className="group"
              >

                {/* Product Image */}
                <div className="relative overflow-hidden rounded-3xl bg-gray-100 dark:bg-gray-900">

                  <Link to={`/product/${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-[400px] object-cover group-hover:scale-105 transition duration-700"
                    />
                  </Link>

                  {/* Remove */}
                  <button
                    type="button"
                    onClick={() => handleRemove(product)}
                    className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/95 dark:bg-gray-900/95 backdrop-blur flex items-center justify-center shadow-lg hover:scale-110 transition"
                    aria-label={`Remove ${product.name} from wishlist`}
                  >
                    <FaHeart className="text-red-500" />
                  </button>

                  {/* Category */}
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1.5 rounded-full bg-white/95 dark:bg-gray-900/95 backdrop-blur text-xs font-medium">
                      {product.category}
                    </span>
                  </div>

                </div>

                {/* Product Details */}
                <div className="pt-5">

                  <div className="flex items-start justify-between gap-4">

                    <Link
                      to={`/product/${product.id}`}
                      className="min-w-0"
                    >
                      <h3 className="font-semibold text-lg truncate hover:opacity-60 transition">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="font-bold whitespace-nowrap">
                      ${Number(product.price).toFixed(2)}
                    </p>

                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mt-3">

                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar
                          key={star}
                          size={13}
                          className={
                            star <= product.rating
                              ? "text-yellow-500"
                              : "text-gray-300 dark:text-gray-700"
                          }
                        />
                      ))}
                    </div>

                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {product.rating}.0
                    </span>

                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 mt-5">

                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black py-3.5 rounded-full text-sm font-medium hover:opacity-80 transition"
                    >
                      <FiShoppingBag />
                      Add to Cart
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRemove(product)}
                      className="w-12 h-12 rounded-full border border-gray-200 dark:border-gray-800 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-900 transition"
                      aria-label={`Remove ${product.name}`}
                    >
                      <FiTrash2 size={17} />
                    </button>

                  </div>

                </div>

              </motion.article>

            ))}

          </div>
        )}

      </section>
    </main>
  );
};

export default Wishlist;