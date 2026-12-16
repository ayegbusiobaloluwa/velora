import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";
import { FaHeart, FaStar } from "react-icons/fa";

import QuickView from "./QuickView";

import products from "../data/products";
import { useWishlist } from "../context/WishlistContext";

import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import SortProducts from "./SortProducts";

const Products = () => {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(() => {
    const requestedCategory = searchParams.get("category");
    const categories = ["All", "Men", "Women", "Shoes", "Accessories"];

    return categories.includes(requestedCategory) ? requestedCategory : "All";
  });
  const [sort, setSort] = useState("featured");

  // Quick View State
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sort) {
        case "low":
          return a.price - b.price;

        case "high":
          return b.price - a.price;

        case "rating":
          return b.rating - a.rating;

        default:
          return 0;
      }
    });

  // Open Quick View
  const openQuickView = (product) => {
    setSelectedProduct(product);
    setQuickViewOpen(true);
  };

  // Close Quick View
  const closeQuickView = () => {
    setQuickViewOpen(false);
    setSelectedProduct(null);
  };

  return (
    <section className="max-w-7xl mx-auto py-24 px-6 text-gray-900 dark:text-white">

      {/* Header */}
      <div className="text-center mb-14">
        <p className="uppercase tracking-[6px] text-gray-500 dark:text-gray-400 text-sm">
          Premium Collection
        </p>

        <h2 className="text-5xl font-bold mt-3">
          Best Sellers
        </h2>

        <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
          Discover our carefully selected fashion pieces designed for
          style, comfort and confidence.
        </p>
      </div>

      {/* Search */}
      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {/* Category */}
      <CategoryFilter
        category={category}
        setCategory={setCategory}
      />

      {/* Sorting */}
      <SortProducts
        sort={sort}
        setSort={setSort}
      />

      {/* Products */}
      <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-4">

        {filteredProducts.map((product) => (

          <motion.div
            key={product.id}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.35 }}
            className="group bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl dark:hover:shadow-black/40 transition-all duration-500"
          >

            {/* Product Image */}
            <div className="relative overflow-hidden">

              <Link to={`/product/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-96 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </Link>

              {/* New Badge */}
              <span className="absolute top-5 left-5 bg-black dark:bg-white text-white dark:text-black text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                New
              </span>

              {/* Wishlist */}
              <button
                onClick={() => toggleWishlist(product)}
                className="absolute top-5 right-5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white w-11 h-11 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                aria-label="Add to wishlist"
              >
                {isWishlisted(product.id) ? (
                  <FaHeart className="text-red-500" />
                ) : (
                  <FiHeart />
                )}
              </button>

              {/* Quick View */}
              <button
                onClick={() => openQuickView(product)}
                className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-6 py-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition duration-500 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
              >
                Quick View
              </button>

            </div>

            {/* Product Details */}
            <div className="p-6">

              {/* Rating */}
              <div className="flex text-yellow-500 mb-3">
                {[...Array(product.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              {/* Product Name */}
              <Link to={`/product/${product.id}`}>
                <h3 className="text-2xl font-semibold hover:text-gray-600 dark:hover:text-gray-300 transition">
                  {product.name}
                </h3>
              </Link>

              {/* Category */}
              <p className="text-gray-500 dark:text-gray-400 mt-2">
                Premium Collection
              </p>

              {/* Price */}
              <div className="mt-5">
                <p className="text-2xl font-bold">
                  ${product.price}
                </p>
              </div>

              {/* Add To Cart */}
              <button
                onClick={() => openQuickView(product)}
                className="w-full mt-8 bg-black text-white dark:bg-white dark:text-black py-4 rounded-full hover:bg-gray-800 dark:hover:bg-gray-200 transition font-medium"
              >
                Add to Cart
              </button>

            </div>

          </motion.div>

        ))}

      </div>

      {/* No Products */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-20">

          <h3 className="text-2xl font-semibold">
            No Products Found
          </h3>

          <p className="text-gray-500 dark:text-gray-400 mt-3">
            Try another search or category.
          </p>

        </div>
      )}

      {/* Quick View */}
      <QuickView
        product={selectedProduct}
        open={quickViewOpen}
        onClose={closeQuickView}
      />

    </section>
  );
};

export default Products;