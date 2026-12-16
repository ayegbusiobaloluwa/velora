import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiHeart,
  FiPackage,
  FiShoppingBag,
} from "react-icons/fi";
import { FaHeart, FaStar } from "react-icons/fa";

import ProductFeatures from "../components/ProductFeatures";
import RecentlyViewed from "../components/RecentlyViewed";
import RelatedProducts from "../components/RelatedProducts";
import Reviews from "../components/Reviews";
import QuickView from "../components/QuickView";

import products from "../data/products";
import { useWishlist } from "../context/WishlistContext";

const Product = () => {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const { toggleWishlist, isWishlisted } = useWishlist();

  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const [mainImage, setMainImage] = useState(
    product?.image || ""
  );

  useEffect(() => {
    if (!product) return;

    const saved =
      JSON.parse(localStorage.getItem("recentlyViewed")) || [];

    const updated = [
      product,
      ...saved.filter(
        (item) => item.id !== product.id
      ),
    ].slice(0, 4);

    localStorage.setItem(
      "recentlyViewed",
      JSON.stringify(updated)
    );

    setMainImage(product.image);
  }, [product]);

  if (!product) {
    return (
      <main className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white flex items-center justify-center px-6 py-32">

        <div className="text-center max-w-md">

          <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center mb-6">
            <FiPackage size={30} />
          </div>

          <h1 className="text-4xl font-bold">
            Product Not Found
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-4 leading-relaxed">
            The product you're looking for doesn't exist
            or may have been removed.
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 mt-8 bg-black dark:bg-white text-white dark:text-black px-7 py-4 rounded-full font-medium hover:opacity-80 transition"
          >
            <FiArrowLeft />
            Back to Shop
          </Link>

        </div>

      </main>
    );
  }

  const productImages =
    product.images?.length > 0
      ? product.images
      : [product.image];

  const recentlyViewed =
    JSON.parse(
      localStorage.getItem("recentlyViewed")
    ) || [];

  const stockMessage =
    product.stock <= 5
      ? `Only ${product.stock} left in stock`
      : "In stock and ready to ship";

  return (
    <>
      {/* Product Section */}
      <main className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white">

        <section className="max-w-7xl mx-auto px-6 pt-32 pb-20">

          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-10">

            <Link
              to="/"
              className="hover:text-black dark:hover:text-white transition"
            >
              Home
            </Link>

            <span>/</span>

            <Link
              to="/shop"
              className="hover:text-black dark:hover:text-white transition"
            >
              Shop
            </Link>

            <span>/</span>

            <span className="text-gray-900 dark:text-white">
              {product.name}
            </span>

          </div>

          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20">

            {/* Product Images */}
            <div>

              <motion.div
                className="relative overflow-hidden rounded-3xl bg-gray-100 dark:bg-gray-900"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3 }}
              >

                <motion.img
                  key={mainImage}
                  src={mainImage}
                  alt={product.name}
                  initial={{
                    opacity: 0,
                    scale: 0.97,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  transition={{
                    duration: 0.3,
                  }}
                  className="w-full h-[500px] md:h-[650px] object-cover"
                />

                {/* Wishlist */}
                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-5 right-5 w-12 h-12 rounded-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white flex items-center justify-center shadow-lg hover:scale-105 transition"
                  aria-label="Add to wishlist"
                >
                  {isWishlisted(product.id) ? (
                    <FaHeart className="text-red-500" />
                  ) : (
                    <FiHeart size={20} />
                  )}
                </button>

              </motion.div>

              {/* Image Thumbnails */}
              <div className="grid grid-cols-4 gap-4 mt-5">

                {productImages.map((image, index) => (

                  <button
                    key={`${image}-${index}`}
                    onClick={() => setMainImage(image)}
                    className={`overflow-hidden rounded-2xl border-2 transition ${
                      mainImage === image
                        ? "border-black dark:border-white"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-24 object-cover hover:scale-105 transition duration-300"
                    />
                  </button>

                ))}

              </div>

            </div>

            {/* Product Information */}
            <div className="flex flex-col justify-center">

              {/* Category */}
              <p className="uppercase tracking-[5px] text-gray-500 dark:text-gray-400 text-sm">
                {product.category}
              </p>

              {/* Name */}
              <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold mt-4 leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mt-6">

                <div className="flex gap-1 text-yellow-500">
                  {[...Array(product.rating)].map(
                    (_, index) => (
                      <FaStar key={index} size={17} />
                    )
                  )}
                </div>

                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {product.rating}/5
                </span>

              </div>

              {/* Price */}
              <div className="mt-7">

                <span className="text-4xl font-bold">
                  ${Number(product.price).toFixed(2)}
                </span>

              </div>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-400 leading-8 mt-7">
                {product.description}
              </p>

              {/* Stock */}
              <div className="flex items-center gap-3 mt-7">

                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    product.stock <= 5
                      ? "bg-yellow-500"
                      : "bg-green-500"
                  }`}
                />

                <span className="text-sm font-medium">
                  {stockMessage}
                </span>

              </div>

              {/* Category */}
              <div className="mt-7">

                <p className="text-sm font-semibold mb-3">
                  Category
                </p>

                <span className="inline-flex items-center px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-700 text-sm">
                  {product.category}
                </span>

              </div>

              {/* Product Options */}
              <div className="mt-8 border border-gray-200 dark:border-gray-800 rounded-2xl p-5">

                <div className="flex items-center gap-3">

                  <FiShoppingBag />

                  <div>
                    <p className="font-semibold">
                      Select your options
                    </p>

                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      Choose your size, color and quantity
                      before adding this item to your cart.
                    </p>
                  </div>

                </div>

              </div>

              {/* Add To Cart */}
              <button
                onClick={() => setQuickViewOpen(true)}
                disabled={product.stock <= 0}
                className="w-full mt-7 bg-black dark:bg-white text-white dark:text-black py-5 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {product.stock <= 0
                  ? "Out of Stock"
                  : "Add to Cart"}
              </button>

              {/* Continue Shopping */}
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 mt-4 py-3 text-sm text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition"
              >
                <FiArrowLeft />
                Continue Shopping
              </Link>

            </div>

          </div>

        </section>

        {/* Product Features */}
        <ProductFeatures />

        {/* Reviews */}
        <Reviews productId={product.id} />

        {/* Recently Viewed */}
        <RecentlyViewed
          products={recentlyViewed.filter(
            (item) => item.id !== product.id
          )}
        />

        {/* Related Products */}
        <RelatedProducts
          category={product.category}
          currentId={product.id}
        />

      </main>

      {/* Quick View */}
      <QuickView
        product={product}
        open={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
      />
    </>
  );
};

export default Product;