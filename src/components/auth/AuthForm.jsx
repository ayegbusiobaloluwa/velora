import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiArrowRight, FiLock } from "react-icons/fi";
import heroImage from "../../assets/hero1.jpg";
import { useAuth } from "../../context/useAuth";

const AuthForm = ({ mode }) => {
  const isSignup = mode === "signup";
  const { signIn, signUp, authError } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");
    setSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");

    if (isSignup && password !== formData.get("confirmPassword")) {
      setFormError("Your passwords don’t match.");
      setSubmitting(false);
      return;
    }

    try {
      if (isSignup) {
        await signUp({ name, email, password });
      } else {
        await signIn({ email, password });
      }

      const destination = location.state?.from?.pathname || "/account";
      navigate(destination, { replace: true });
    } catch (error) {
      setFormError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#816444] focus:ring-2 focus:ring-[#816444]/15 dark:border-gray-700 dark:bg-[#1a1917] dark:text-white dark:placeholder:text-gray-500";

  return (
    <main className="bg-[#faf9f6] px-4 pb-20 pt-28 text-[#211d19] dark:bg-[#11100f] dark:text-white sm:px-6 sm:pt-32">
      <section className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] border border-black/5 bg-white shadow-sm dark:border-white/10 dark:bg-[#1a1917] lg:min-h-[650px] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative hidden min-h-[650px] overflow-hidden lg:block">
          <img
            src={heroImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/5" />
          <div className="absolute bottom-10 left-10 max-w-sm text-white">
            <p className="text-xs uppercase tracking-[0.22em] text-white/75">
              Your style, your story
            </p>
            <p className="font-display mt-3 text-4xl leading-tight">
              Good to have you here.
            </p>
          </div>
        </div>

        <div className="flex items-center px-6 py-10 sm:px-12 lg:px-14">
          <div className="mx-auto w-full max-w-md">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#816444] dark:text-[#d1b18d]">
              VELORA account
            </p>
            <h1 className="font-display mt-3 text-4xl sm:text-5xl">
              {isSignup ? "Create your account" : "Welcome back"}
            </h1>
            <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
              {isSignup
                ? "Join us to make your next visit feel a little more personal."
                : "Sign in to pick up where you left off."}
            </p>

            {authError && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
              >
                {authError}{" "}
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="font-semibold underline underline-offset-2"
                >
                  Retry
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {isSignup && (
                <div>
                  <label htmlFor="auth-name" className="mb-2 block text-sm font-medium">
                    Full name
                  </label>
                  <input
                    id="auth-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    minLength={1}
                    maxLength={80}
                    required
                    className={inputClass}
                    placeholder="Your name"
                  />
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="mb-2 block text-sm font-medium">
                  Email address
                </label>
                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  className={inputClass}
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="auth-password" className="mb-2 block text-sm font-medium">
                  Password
                </label>
                <input
                  id="auth-password"
                  name="password"
                  type="password"
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  minLength={isSignup ? 10 : undefined}
                  maxLength={128}
                  required
                  className={inputClass}
                  placeholder={isSignup ? "At least 10 characters" : "Your password"}
                />
                {isSignup && (
                  <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    Use at least 10 characters.
                  </p>
                )}
              </div>

              {isSignup && (
                <div>
                  <label htmlFor="auth-confirm-password" className="mb-2 block text-sm font-medium">
                    Confirm password
                  </label>
                  <input
                    id="auth-confirm-password"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    minLength={10}
                    maxLength={128}
                    required
                    className={inputClass}
                    placeholder="Enter your password again"
                  />
                </div>
              )}

              {formError && (
                <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[#211d19] px-7 text-sm font-medium text-white transition hover:bg-[#524435] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#f4eee5] dark:text-[#211d19] dark:hover:bg-white"
              >
                {submitting
                  ? "Please wait..."
                  : isSignup
                    ? "Create account"
                    : "Sign in"}
                {!submitting && <FiArrowRight />}
              </button>
            </form>

            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <FiLock aria-hidden="true" />
              <span>Your password is never stored in your browser.</span>
            </div>

            <p className="mt-8 text-center text-sm text-gray-600 dark:text-gray-300">
              {isSignup ? "Already have an account?" : "New to VELORA?"}{" "}
              <Link
                to={isSignup ? "/login" : "/signup"}
                className="font-medium text-[#816444] underline underline-offset-4 dark:text-[#d1b18d]"
              >
                {isSignup ? "Sign in" : "Create an account"}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AuthForm;
