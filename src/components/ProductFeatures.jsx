import { motion } from "framer-motion";
import {
  FiTruck,
  FiRefreshCcw,
  FiShield,
  FiArrowRight,
} from "react-icons/fi";

const features = [
  {
    icon: FiTruck,
    title: "Free Shipping",
    description: "Enjoy complimentary shipping on orders over $100.",
    detail: "Fast & reliable delivery",
  },
  {
    icon: FiRefreshCcw,
    title: "Easy Returns",
    description: "Shop confidently with our simple 30-day return policy.",
    detail: "Hassle-free returns",
  },
  {
    icon: FiShield,
    title: "Secure Payment",
    description: "Your payment information is protected throughout checkout.",
    detail: "Safe & secure checkout",
  },
];

const ProductFeatures = () => {
  return (
    <section className="border-y border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="max-w-7xl mx-auto px-6 py-24">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">

          <p className="text-sm uppercase tracking-[5px] text-gray-500 dark:text-gray-400">
            The VELORA Standard
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Shop With Confidence
          </h2>

          <p className="text-gray-500 dark:text-gray-400 mt-4 leading-7">
            Every part of your VELORA experience is designed to be simple,
            secure and effortless.
          </p>

        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -6 }}
                className="group border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-3xl p-8 md:p-10 transition-shadow duration-300 hover:shadow-xl"
              >

                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-gray-100 dark:bg-gray-900 flex items-center justify-center group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition duration-300">
                  <Icon size={25} />
                </div>

                {/* Content */}
                <h3 className="font-bold text-xl mt-7">
                  {feature.title}
                </h3>

                <p className="text-gray-500 dark:text-gray-400 mt-3 leading-7">
                  {feature.description}
                </p>

                {/* Detail */}
                <div className="flex items-center gap-2 mt-6 text-sm font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-black dark:bg-white" />

                  {feature.detail}

                  <FiArrowRight
                    size={15}
                    className="ml-auto group-hover:translate-x-1 transition-transform"
                  />
                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default ProductFeatures;