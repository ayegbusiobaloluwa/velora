import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiHeart } from "react-icons/fi";
import { FaHeart, FaStar } from "react-icons/fa";

import products from "../data/products";
import { useWishlist } from "../context/WishlistContext";

const RelatedProducts = ({ category, currentId }) => {
  const { toggleWishlist, isWishlisted } = useWishlist();

  const related = products
    .filter(
      (product) =>
        product.category === category &&
        product.id !== currentId
    )
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="max-w-7xl mx-auto px-6 py-24">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">

          <div>
            <p className="text-sm uppercase tracking-[5px] text-gray-500 dark:text-gray-400">
              More From {category}
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mt-3">
              You May Also Like
            </h2>

            <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-xl leading-7">
              Explore more pieces from our {category.toLowerCase()} collection
              that pair perfectly with your style.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-medium border-b border-black dark:border-white pb-2 w-fit hover:opacity-60 transition"
          >
            View All Products
            <FiArrowRight />
          </Link>

        </div>

        {/* Products */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {related.map((product, index) => (

            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
              }}
              className="group"
            >

              {/* Image */}
              <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-gray-950">

                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-[380px] object-cover group-hover:scale-105 transition duration-700"
                  />
                </Link>

                {/* Wishlist */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/95 dark:bg-gray-900/95 backdrop-blur flex items-center justify-center shadow-lg hover:scale-110 transition"
                  aria-label={
                    isWishlisted(product.id)
                      ? "Remove from wishlist"
                      : "Add to wishlist"
                  }
                >
                  {isWishlisted(product.id) ? (
                    <FaHeart className="text-red-500" />
                  ) : (
                    <FiHeart size={19} />
                  )}
                </button>

                {/* Category */}
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1.5 rounded-full bg-white/95 dark:bg-gray-900/95 backdrop-blur text-xs font-medium">
                    {product.category}
                  </span>
                </div>

              </div>

              {/* Details */}
              <div className="pt-5 px-1">

                <div className="flex items-center justify-between gap-3">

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

                  <div className="flex gap-1 text-yellow-500">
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

                {/* View Product */}
                <Link
                  to={`/product/${product.id}`}
                  className="inline-flex items-center gap-2 mt-5 text-sm font-medium opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                >
                  View Product
                  <FiArrowRight />
                </Link>

              </div>

            </motion.article>

          ))}

        </div>

      </div>
    </section>
  );
};

export default RelatedProducts;