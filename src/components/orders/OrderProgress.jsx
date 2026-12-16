import OrderProgress from "../components/orders/OrderProgress";
import {
  FiCheck,
  FiPackage,
  FiClock,
  FiTruck,
  FiHome,
} from "react-icons/fi";

const statuses = [
  {
    name: "Ordered",
    icon: FiClock,
  },
  {
    name: "Processing",
    icon: FiPackage,
  },
  {
    name: "Shipped",
    icon: FiTruck,
  },
  {
    name: "Delivered",
    icon: FiHome,
  },
];

const OrderProgress = ({ status }) => {
  const currentIndex = statuses.findIndex(
    (item) => item.name === status
  );

  return (
    <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs uppercase tracking-[3px] text-gray-500 dark:text-gray-400">
            Order Progress
          </p>

          <h3 className="text-xl font-bold mt-2">
            {status}
          </h3>
        </div>

        <span
          className={`px-4 py-2 rounded-full text-xs font-semibold ${
            status === "Ordered"
              ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-950/50 dark:text-yellow-400"
              : status === "Processing"
              ? "bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400"
              : status === "Shipped"
              ? "bg-purple-100 text-purple-700 dark:bg-purple-950/50 dark:text-purple-400"
              : "bg-green-100 text-green-700 dark:bg-green-950/50 dark:text-green-400"
          }`}
        >
          {status}
        </span>
      </div>

      <div className="relative">
        {/* Progress Line */}
        <div className="absolute left-0 right-0 top-6 h-1 bg-gray-200 dark:bg-gray-800 rounded-full" />

        <div
          className="absolute left-0 top-6 h-1 bg-black dark:bg-white rounded-full transition-all duration-500"
          style={{
            width:
              currentIndex <= 0
                ? "0%"
                : `${(currentIndex / (statuses.length - 1)) * 100}%`,
          }}
        />

        {/* Status Steps */}
        <div className="relative flex justify-between">
          {statuses.map((item, index) => {
            const Icon = item.icon;

            const isCompleted = index < currentIndex;
            const isCurrent = index === currentIndex;

            return (
              <div
                key={item.name}
                className="flex flex-col items-center"
              >
                {/* Circle */}
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center border-4 transition-all duration-500 ${
                    isCompleted
                      ? "bg-black border-black text-white dark:bg-white dark:border-white dark:text-black"
                      : isCurrent
                      ? "bg-white border-black text-black dark:bg-gray-950 dark:border-white dark:text-white"
                      : "bg-white border-gray-200 text-gray-400 dark:bg-gray-950 dark:border-gray-700 dark:text-gray-600"
                  }`}
                >
                  {isCompleted ? (
                    <FiCheck size={18} />
                  ) : (
                    <Icon size={18} />
                  )}
                </div>

                {/* Label */}
                <p
                  className={`mt-3 text-xs sm:text-sm font-medium text-center ${
                    isCompleted || isCurrent
                      ? "text-gray-900 dark:text-white"
                      : "text-gray-400 dark:text-gray-600"
                  }`}
                >
                  {item.name}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default OrderProgress;