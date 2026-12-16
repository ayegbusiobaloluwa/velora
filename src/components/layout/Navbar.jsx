import { useState, useEffect } from "react";
import {
  FiMenu,
  FiX,
  FiHeart,
  FiShoppingBag,
  FiUser,
  FiSun,
  FiMoon,
} from "react-icons/fi";
import { Link } from "react-router-dom";

import CartDrawer from "../CartDrawer";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/useAuth";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { darkMode, toggleDarkMode } = useTheme();
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
          <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
             scrolled
            ? "bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg shadow-md"
            : "bg-white dark:bg-gray-900 shadow-sm"
              }`}
            >
        <nav className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center text-gray-900 dark:text-white">

          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-semibold tracking-[0.28em] transition hover:opacity-70 sm:text-3xl"
            aria-label="VELORA home"
          >
            VELORA
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-10 uppercase text-sm font-medium">
            <li>
              <Link
                to="/"
                className="hover:text-gray-500 dark:hover:text-gray-300 transition"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/shop"
                className="hover:text-gray-500 dark:hover:text-gray-300 transition"
              >
                Shop
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className="hover:text-gray-500 dark:hover:text-gray-300 transition"
              >
                About
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                className="hover:text-gray-500 dark:hover:text-gray-300 transition"
              >
                Contact
              </Link>
            </li>

            <li>
              <Link
                to="/orders"
                className="hover:text-gray-500 dark:hover:text-gray-300 transition"
              >
                Orders
              </Link>
            </li>
          </ul>

          {/* Desktop Icons */}
          <div className="hidden lg:flex items-center gap-6">

            {/* Dark Mode */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              aria-label="Toggle dark mode"
              title={darkMode ? "Light mode" : "Dark mode"}
            >
              {darkMode ? (
                <FiSun size={22} />
              ) : (
                <FiMoon size={22} />
              )}
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative hover:text-red-500 transition"
              aria-label="Wishlist"
            >
              <FiHeart size={22} />

              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 flex items-center justify-center w-5 h-5 rounded-full bg-red-500 text-white text-xs">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative hover:text-gray-500 dark:hover:text-gray-300 transition"
              aria-label="Shopping cart"
            >
              <FiShoppingBag size={22} />

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 flex items-center justify-center w-5 h-5 rounded-full bg-black dark:bg-white text-white dark:text-black text-xs">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Account */}
            <Link
              to={user ? "/account" : "/login"}
              className="transition hover:text-gray-500 dark:hover:text-gray-300"
              aria-label={user ? "Your account" : "Sign in"}
              title={user ? "Your account" : "Sign in"}
            >
              <FiUser size={22} />
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden hover:opacity-70 transition"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <FiX size={30} />
            ) : (
              <FiMenu size={30} />
            )}
          </button>
        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-lg border-t border-gray-200 dark:border-gray-800">
            <div className="flex flex-col gap-6 p-6">

              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="hover:text-gray-500 dark:hover:text-gray-300 transition"
              >
                Home
              </Link>

              <Link
                to="/shop"
                onClick={() => setMenuOpen(false)}
                className="hover:text-gray-500 dark:hover:text-gray-300 transition"
              >
                Shop
              </Link>

              <Link
                to="/about"
                onClick={() => setMenuOpen(false)}
                className="hover:text-gray-500 dark:hover:text-gray-300 transition"
              >
                About
              </Link>

              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="hover:text-gray-500 dark:hover:text-gray-300 transition"
              >
                Contact
              </Link>

              <Link
                to="/orders"
                onClick={() => setMenuOpen(false)}
                className="hover:text-gray-500 dark:hover:text-gray-300 transition"
              >
                Orders
              </Link>

              <Link
                to={user ? "/account" : "/login"}
                onClick={() => setMenuOpen(false)}
                className="hover:text-gray-500 dark:hover:text-gray-300 transition"
              >
                {user ? "My account" : "Sign in"}
              </Link>

              {!user && (
                <Link
                  to="/signup"
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-gray-500 dark:hover:text-gray-300 transition"
                >
                  Create account
                </Link>
              )}

              <Link
                to="/wishlist"
                onClick={() => setMenuOpen(false)}
                className="hover:text-gray-500 dark:hover:text-gray-300 transition"
              >
                Wishlist ({wishlistCount})
              </Link>

              <button
                onClick={() => {
                  setMenuOpen(false);
                  setCartOpen(true);
                }}
                className="text-left hover:text-gray-500 dark:hover:text-gray-300 transition"
              >
                Cart ({cartCount})
              </button>

              {/* Mobile Dark Mode */}
              <button
                onClick={toggleDarkMode}
                className="flex items-center gap-3 text-left hover:text-gray-500 dark:hover:text-gray-300 transition"
              >
                {darkMode ? (
                  <>
                    <FiSun size={20} />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <FiMoon size={20} />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>

            </div>
          </div>
        )}
      </header>

      {/* Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        setOpen={setCartOpen}
      />
    </>
  );
};

export default Navbar;