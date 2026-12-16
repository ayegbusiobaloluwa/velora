import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">

          {/* Logo */}

          <div>
            <h2 className="font-display mb-5 text-3xl font-medium tracking-[0.12em]">
              VELORA
            </h2>

            <p className="max-w-xs leading-7 text-gray-400">
              Considered pieces for the everyday. Find your next favourite
              and make it your own.
            </p>
          </div>

          {/* Shop */}

          <div>
            <h3 className="text-xl font-semibold mb-5">
              Shop
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li><Link to="/shop?category=Men">Men</Link></li>
              <li><Link to="/shop?category=Women">Women</Link></li>
              <li><Link to="/shop?category=Shoes">Shoes</Link></li>
              <li><Link to="/shop?category=Accessories">Accessories</Link></li>
            </ul>
          </div>

          {/* Company */}

          <div>
            <h3 className="text-xl font-semibold mb-5">
              Company
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/policies#privacy">Privacy</Link></li>
              <li><Link to="/policies#terms">Terms</Link></li>
            </ul>
          </div>

          {/* Help */}

          <div>
            <h3 className="text-xl font-semibold mb-5">
              Need a hand?
            </h3>

            <p className="mb-4 leading-7 text-gray-400">
              Find a quick answer or get in touch with our team.
            </p>
            <ul className="space-y-3 text-gray-300">
              <li><Link to="/contact">Contact us</Link></li>
              <li><Link to="/orders">Track an order</Link></li>
            </ul>
          </div>

        </div>

        <hr className="my-10 border-gray-700" />

        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} VELORA. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;