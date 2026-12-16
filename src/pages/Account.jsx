import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiLogOut, FiPackage, FiUser } from "react-icons/fi";
import { useAuth } from "../context/useAuth";

const Account = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setError("");
    setSigningOut(true);
    try {
      await signOut(() => navigate("/", { replace: true }));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <main className="min-h-[70vh] bg-[#faf9f6] px-6 pb-20 pt-32 text-[#211d19] dark:bg-[#11100f] dark:text-white">
      <section className="mx-auto max-w-4xl">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#816444] dark:text-[#d1b18d]">
          Your space
        </p>
        <h1 className="font-display mt-3 text-5xl">My account</h1>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          Welcome back, {user.name}.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-gray-200 bg-white p-7 dark:border-gray-800 dark:bg-[#1a1917]">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[#f0ede6] text-[#816444] dark:bg-[#302a24] dark:text-[#d1b18d]">
              <FiUser />
            </span>
            <h2 className="font-display mt-5 text-2xl">Profile details</h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-gray-500 dark:text-gray-400">Name</dt>
                <dd className="mt-1 font-medium">{user.name}</dd>
              </div>
              <div>
                <dt className="text-gray-500 dark:text-gray-400">Email</dt>
                <dd className="mt-1 break-all font-medium">{user.email}</dd>
              </div>
            </dl>
          </article>

          <article className="rounded-2xl border border-gray-200 bg-white p-7 dark:border-gray-800 dark:bg-[#1a1917]">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[#f0ede6] text-[#816444] dark:bg-[#302a24] dark:text-[#d1b18d]">
              <FiPackage />
            </span>
            <h2 className="font-display mt-5 text-2xl">Your orders</h2>
            <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
              Check your recent order history and delivery updates.
            </p>
            <Link
              to="/orders"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#816444] hover:underline dark:text-[#d1b18d]"
            >
              View orders <FiArrowRight />
            </Link>
          </article>
        </div>

        {error && (
          <p role="alert" className="mt-6 text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full border border-gray-300 px-6 text-sm font-medium transition hover:bg-gray-100 disabled:opacity-50 dark:border-gray-700 dark:hover:bg-gray-900"
        >
          <FiLogOut />
          {signingOut ? "Signing out..." : "Sign out"}
        </button>
      </section>
    </main>
  );
};

export default Account;
