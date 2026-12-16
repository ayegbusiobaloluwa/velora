import { useState, useEffect } from "react";
import { FiX, FiMinus, FiPlus } from "react-icons/fi";
import { FaStar } from "react-icons/fa";

import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

const QuickView = ({ product, open, onClose }) => {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedSize("");
      setSelectedColor("");
      setQuantity(1);
    }
  }, [product]);

  if (!open || !product) return null;

  const handleAddToCart = () => {
    if (!selectedSize) {
      showToast({
        message: "Please select a size.",
        type: "error",
      });
      return;
    }

    if (!selectedColor) {
      showToast({
        message: "Please select a color.",
        type: "error",
      });
      return;
    }

    addToCart(product, {
      size: selectedSize,
      color: selectedColor,
      quantity,
    });

    showToast({
      message: `${product.name} added to your cart.`,
      type: "success",
    });

    setTimeout(() => {
      onClose();
    }, 500);
  };

  const increaseQuantity = () => {
    if (quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  return (
    <>
      {/* Background */}
      <div
        className="fixed inset-0 bg-black/60 z-[60]"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
        <div
          className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-3xl shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            <FiX size={20} />
          </button>

          <div className="grid md:grid-cols-2">
            {/* Product Image */}
            <div className="bg-gray-100 dark:bg-gray-800">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full min-h-[400px] object-cover"
              />
            </div>

            {/* Product Information */}
            <div className="p-6 md:p-10">
              <p className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3">
                {product.category}
              </p>

              <h2 className="text-3xl font-semibold mb-4">
                {product.name}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-5">
                <div className="flex gap-1">
                  {[...Array(product.rating)].map((_, index) => (
                    <FaStar
                      key={index}
                      className="text-yellow-500"
                      size={15}
                    />
                  ))}
                </div>

                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {product.rating}/5
                </span>
              </div>

              {/* Price */}
              <p className="text-2xl font-semibold mb-6">
                ${Number(product.price).toFixed(2)}
              </p>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Size */}
              <div className="mb-7">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-medium">
                    {product.category === "Shoes"
                      ? "Shoe Size"
                      : "Size"}
                  </h3>

                  {selectedSize && (
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Selected: {selectedSize}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-3">
                  {product.sizes?.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[48px] px-4 py-3 rounded-xl border transition ${
                        selectedSize === size
                          ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
                          : "border-gray-300 dark:border-gray-700 hover:border-black dark:hover:border-white"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div className="mb-7">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-medium">
                    Color
                  </h3>

                  {selectedColor && (
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Selected: {selectedColor}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-3">
                  {product.colors?.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2.5 rounded-full border text-sm transition ${
                        selectedColor === color
                          ? "border-black dark:border-white ring-2 ring-black dark:ring-white ring-offset-2 dark:ring-offset-gray-900"
                          : "border-gray-300 dark:border-gray-700"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-8">
                <h3 className="font-medium mb-3">
                  Quantity
                </h3>

                <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-xl w-fit">
                  <button
                    onClick={decreaseQuantity}
                    className="w-12 h-12 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                  >
                    <FiMinus />
                  </button>

                  <span className="w-12 text-center font-medium">
                    {quantity}
                  </span>

                  <button
                    onClick={increaseQuantity}
                    className="w-12 h-12 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                  >
                    <FiPlus />
                  </button>
                </div>

                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  {product.stock} items available
                </p>
              </div>

              {/* Add To Cart */}
              <button
                onClick={handleAddToCart}
                className="w-full bg-black text-white dark:bg-white dark:text-black py-4 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default QuickView;