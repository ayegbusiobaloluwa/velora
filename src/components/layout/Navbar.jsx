import { useEffect, useState } from "react";
import {
  FiMenu,
  FiX,
  FiHeart,
  FiShoppingBag,
  FiUser,
  FiSun,
  FiMoon,
} from "react-icons/fi";
import { Link, NavLink, useLocation } from "react-router-dom";

import CartDrawer from "../CartDrawer";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/useAuth";

const navigationLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "Our story" },
  { to: "/contact", label: "Contact" },
  { to: "/orders", label: "Orders" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const location = useLocation();

  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { darkMode, toggleDarkMode } = useTheme();
  const { user } = useAuth();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `relative py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-[#816444] after:transition-transform dark:after:bg-[#d1b18d] ${
      isActive
        ? "text-[#816444] after:scale-x-100 dark:text-[#d1b18d]"
        : "text-[#514b44] after:scale-x-0 hover:text-[#816444] hover:after:scale-x-100 dark:text-[#e8e1d8] dark:hover:text-[#d1b18d]"
    }`;

  const iconButtonClass =
    "relative grid h-10 w-10 place-items-center rounded-full text-[#37312a] transition hover:bg-black/5 hover:text-[#816444] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#816444] dark:text-[#f3eee7] dark:hover:bg-white/10 dark:hover:text-[#d1b18d]";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-black/10 bg-[#faf9f6]/95 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#11100f]/95"
            : "border-transparent bg-[#faf9f6]/90 dark:bg-[#11100f]/90"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          <Link
            to="/"
            className="font-display text-[1.65rem] font-semibold tracking-[0.2em] text-[#211d19] transition hover:text-[#816444] dark:text-[#f8f4ed] dark:hover:text-[#d1b18d] sm:text-3xl"
            aria-label="VELORA home"
          >
            VELORA
          </Link>

          <div className="hidden items-center gap-8 lg:flex xl:gap-10">
            {navigationLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-1 lg:flex">
            <button
              type="button"
              onClick={toggleDarkMode}
              className={iconButtonClass}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              title={darkMode ? "Light mode" : "Dark mode"}
            >
              {darkMode ? <FiSun size={19} /> : <FiMoon size={19} />}
            </button>

            <Link
              to="/wishlist"
              className={iconButtonClass}
              aria-label={`Wishlist${wishlistCount ? `, ${wishlistCount} items` : ""}`}
              title="Wishlist"
            >
              <FiHeart size={19} />
              {wishlistCount > 0 && (
                <span className="absolute right-0.5 top-0.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-[#816444] px-1 text-[9px] font-semibold text-white dark:bg-[#d1b18d] dark:text-[#211d19]">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className={iconButtonClass}
              aria-label={`Shopping cart${cartCount ? `, ${cartCount} items` : ""}`}
              title="Shopping cart"
            >
              <FiShoppingBag size={19} />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-[#211d19] px-1 text-[9px] font-semibold text-white dark:bg-[#f4eee5] dark:text-[#211d19]">
                  {cartCount}
                </span>
              )}
            </button>

            <Link
              to={user ? "/account" : "/login"}
              className={`${iconButtonClass} ml-1 border border-black/10 dark:border-white/15`}
              aria-label={user ? "Your account" : "Sign in"}
              title={user ? "Your account" : "Sign in"}
            >
              <FiUser size={19} />
            </Link>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className={iconButtonClass}
              aria-label={`Shopping cart${cartCount ? `, ${cartCount} items` : ""}`}
            >
              <FiShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-[#211d19] px-1 text-[9px] font-semibold text-white dark:bg-[#f4eee5] dark:text-[#211d19]">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((isOpen) => !isOpen)}
              className={iconButtonClass}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? <FiX size={21} /> : <FiMenu size={21} />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-black/10 bg-[#faf9f6] px-5 pb-6 pt-3 text-[#211d19] shadow-xl dark:border-white/10 dark:bg-[#171513] dark:text-white lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl">
              <div className="grid gap-1">
                {navigationLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 text-sm transition ${
                        isActive
                          ? "bg-[#eee9e0] font-medium text-[#816444] dark:bg-white/10 dark:text-[#d1b18d]"
                          : "hover:bg-black/5 dark:hover:bg-white/5"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-black/10 pt-4 dark:border-white/10">
                <Link
                  to={user ? "/account" : "/login"}
                  className="flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm transition hover:bg-black/5 dark:hover:bg-white/5"
                >
                  <FiUser />
                  {user ? "My account" : "Sign in"}
                </Link>
                {!user ? (
                  <Link
                    to="/signup"
                    className="flex min-h-11 items-center justify-center rounded-full bg-[#211d19] px-4 text-sm font-medium text-white transition hover:bg-[#524435] dark:bg-[#f4eee5] dark:text-[#211d19] dark:hover:bg-white"
                  >
                    Create account
                  </Link>
                ) : (
                  <Link
                    to="/wishlist"
                    className="flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm transition hover:bg-black/5 dark:hover:bg-white/5"
                  >
                    <FiHeart />
                    Wishlist <span className="text-[#816444]">{wishlistCount}</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={toggleDarkMode}
                  className="col-span-2 flex min-h-11 items-center gap-2 rounded-xl px-4 text-left text-sm transition hover:bg-black/5 dark:hover:bg-white/5"
                >
                  {darkMode ? <FiSun /> : <FiMoon />}
                  {darkMode ? "Light appearance" : "Dark appearance"}
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      <CartDrawer open={cartOpen} setOpen={setCartOpen} />
    </>
  );
};

export default Navbar;
