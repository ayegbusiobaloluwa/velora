import { FiTruck, FiShield, FiRefreshCw, FiHeadphones } from "react-icons/fi";

const benefits = [
  {
    icon: <FiTruck size={40} />,
    title: "Free Shipping",
    text: "Free shipping on all orders over $100.",
  },
  {
    icon: <FiShield size={40} />,
    title: "Secure Payment",
    text: "Your payment information is always protected.",
  },
  {
    icon: <FiRefreshCw size={40} />,
    title: "Easy Returns",
    text: "30-day hassle-free return policy.",
  },
  {
    icon: <FiHeadphones size={40} />,
    title: "24/7 Support",
    text: "Our support team is always ready to help.",
  },
];

const Benefits = () => {
  return (
    <section className="bg-[#f3f0e9] py-20 dark:bg-[#171513] sm:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#816444] dark:text-[#d1b18d]">
            The VELORA difference
          </p>
          <h2 className="font-display mt-3 text-4xl font-medium text-gray-900 dark:text-white sm:text-5xl">
            Made for real life
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-black/5 bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-[#211f1c]"
            >
              <div className="mb-6 flex justify-center text-[#816444] dark:text-[#d1b18d]">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;