import { useState } from "react";
import { useToast } from "../context/ToastContext";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const { showToast } = useToast();

  const handleSubmit = (event) => {
    event.preventDefault();
    showToast({
      message: "Thanks for your interest. Newsletter sign-up is in demo mode and isn't stored yet.",
      type: "info",
      duration: 5000,
    });
    setEmail("");
  };

  return (
    <section id="newsletter" className="bg-[#211d19] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">

        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#d1b18d]">
          A little note from us
        </p>
        <h2 className="font-display mb-5 mt-3 text-4xl font-medium sm:text-5xl">
          Good things, occasionally.
        </h2>

        <p className="mb-8 text-gray-300">
          Get first looks at new arrivals, thoughtful edits, and things worth
          keeping.
        </p>

        <form onSubmit={handleSubmit} className="mx-auto flex max-w-xl flex-col gap-3 sm:flex-row">
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            aria-label="Email address"
            placeholder="Enter your email"
            className="min-h-14 flex-1 rounded-full border border-white/20 bg-white/10 px-6 text-white outline-none placeholder:text-gray-400 focus:border-[#d1b18d]"
          />
          <button
            type="submit"
            className="min-h-14 rounded-full bg-[#f4eee5] px-8 font-medium text-[#211d19] transition hover:bg-white"
          >
            Join the list
          </button>
        </form>

      </div>
    </section>
  );
};

export default Newsletter;