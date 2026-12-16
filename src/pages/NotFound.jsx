import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

const NotFound = () => {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#faf9f6] px-6 py-32 text-center text-[#211d19] dark:bg-[#11100f] dark:text-white">
      <div className="max-w-lg">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#816444] dark:text-[#d1b18d]">
          404 — Page not found
        </p>
        <h1 className="font-display mt-5 text-5xl sm:text-6xl">
          This page took a different turn.
        </h1>
        <p className="mt-5 leading-7 text-gray-600 dark:text-gray-300">
          The link may be out of date, or the page may have moved. Let’s get you
          back to the good stuff.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#211d19] px-7 text-sm font-medium text-white transition hover:bg-[#524435] dark:bg-[#f4eee5] dark:text-[#211d19] dark:hover:bg-white"
        >
          <FiArrowLeft /> Back to VELORA
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
