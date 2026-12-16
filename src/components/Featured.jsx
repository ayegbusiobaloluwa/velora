import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import men from "../assets/categories/men.jpg";
import women from "../assets/categories/women.jpg";
import shoes from "../assets/categories/shoes.jpg";
import accessories from "../assets/categories/accessories.jpg";

const categories = [
  { title: "Men", image: men },
  { title: "Women", image: women },
  { title: "Shoes", image: shoes },
  { title: "Accessories", image: accessories },
];

const Featured = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#816444] dark:text-[#d1b18d]">
            Find your fit
          </p>
          <h2 className="font-display mt-2 text-4xl font-medium text-gray-900 dark:text-white sm:text-5xl">
            Shop by category
          </h2>
        </div>
        <Link
          to="/shop"
          className="text-sm font-medium text-gray-600 underline decoration-gray-300 underline-offset-4 transition hover:text-black dark:text-gray-300 dark:hover:text-white"
        >
          View all pieces
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <motion.div
            key={category.title}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.25 }}
          >
            <Link
              to={`/shop?category=${encodeURIComponent(category.title)}`}
              className="group relative block h-[360px] overflow-hidden rounded-2xl bg-gray-200 sm:h-[420px]"
            >
              <img
                src={category.image}
                alt=""
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent transition group-hover:from-black/80" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white sm:p-7">
                <h3 className="font-display text-3xl">{category.title}</h3>
                <span
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/60 text-lg transition group-hover:bg-white group-hover:text-black"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Featured;