import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Fashion Enthusiast",
    text: "The quality exceeded my expectations. Shopping with VELORA has been an amazing experience.",
  },
  {
    name: "Michael Brown",
    role: "Verified Customer",
    text: "Fast delivery, premium clothing, and excellent customer service. I'll definitely order again.",
  },
  {
    name: "Emily Wilson",
    role: "Loyal Customer",
    text: "The designs are elegant and the website is incredibly easy to use. Highly recommended.",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-white py-20 dark:bg-[#11100f] sm:py-24">
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-center text-xs font-medium uppercase tracking-[0.22em] text-[#816444] dark:text-[#d1b18d]">
          Notes from the community
        </p>
        <h2 className="font-display mb-4 mt-3 text-center text-4xl font-medium text-gray-900 dark:text-white sm:text-5xl">
          Worn and loved
        </h2>

        <p className="mb-12 text-center text-gray-500 dark:text-gray-400">
          Trusted by thousands of happy customers.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              transition={{ duration: .3 }}
              className="rounded-2xl border border-gray-100 bg-[#faf9f6] p-8 shadow-sm dark:border-gray-800 dark:bg-[#1a1917]"
            >
              <div className="flex text-yellow-500 mb-5">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="leading-7 text-gray-600 dark:text-gray-300">
                "{item.text}"
              </p>

              <div className="mt-8">
                <h3 className="font-semibold text-lg">
                  {item.name}
                </h3>

                <p className="text-gray-500 text-sm">
                  {item.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;