import { FiArrowUpRight, FiMail } from "react-icons/fi";
import { Link } from "react-router-dom";

const shopLinks = [
  { to: "/shop?category=Men", label: "Men" },
  { to: "/shop?category=Women", label: "Women" },
  { to: "/shop?category=Shoes", label: "Shoes" },
  { to: "/shop?category=Accessories", label: "Accessories" },
];

const companyLinks = [
  { to: "/about", label: "Our story" },
  { to: "/contact", label: "Contact" },
  { to: "/policies#privacy", label: "Privacy" },
  { to: "/policies#terms", label: "Terms" },
];

const Footer = () => {
  const linkClass =
    "inline-flex items-center gap-1 text-sm text-white/65 transition hover:text-white";

  return (
    <footer className="bg-[#211d19] text-white">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-14 sm:px-8 sm:pt-20">
        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] md:gap-8">
          <div className="max-w-sm">
            <Link
              to="/"
              className="font-display inline-flex text-3xl font-medium tracking-[0.12em] transition hover:text-[#d1b18d]"
            >
              VELORA
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-7 text-white/65">
              Considered pieces for the everyday. Find your next favourite and
              make it your own.
            </p>
            <Link
              to="/shop"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#d1b18d] transition hover:text-white"
            >
              Explore the collection <FiArrowUpRight />
            </Link>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
              Shop
            </h2>
            <ul className="mt-5 space-y-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
              Discover
            </h2>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
              Need a hand?
            </h2>
            <p className="mt-5 text-sm leading-6 text-white/65">
              Questions about a piece or an order? We’re here to help.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/25 px-4 text-sm transition hover:border-white hover:bg-white hover:text-[#211d19]"
              >
                <FiMail /> Contact us
              </Link>
              <Link
                to="/orders"
                className="inline-flex min-h-10 items-center rounded-full px-3 text-sm text-white/65 transition hover:text-white"
              >
                Track an order <FiArrowUpRight className="ml-1" />
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VELORA. All rights reserved.</p>
          <p>Style, made personal.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
