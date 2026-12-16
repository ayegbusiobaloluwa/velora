import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiMail, FiMessageCircle, FiPackage } from "react-icons/fi";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#816444] focus:ring-2 focus:ring-[#816444]/15 dark:border-gray-700 dark:bg-[#1a1917] dark:text-white dark:placeholder:text-gray-500";

  return (
    <main className="bg-[#faf9f6] text-[#211d19] dark:bg-[#11100f] dark:text-white">
      <section className="px-6 pb-20 pt-32 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#816444] dark:text-[#d1b18d]">
            We’re here to help
          </p>
          <h1 className="font-display mt-4 text-5xl sm:text-6xl">
            Let’s talk.
          </h1>
          <p className="mt-5 max-w-xl leading-7 text-gray-600 dark:text-gray-300">
            A question about a piece, your order, or anything else? Send us a
            note and we’ll point you in the right direction.
          </p>

          <div className="mt-12 grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <aside className="space-y-4">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#1a1917]">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#f0ede6] text-[#816444] dark:bg-[#302a24] dark:text-[#d1b18d]">
                  <FiMessageCircle />
                </span>
                <h2 className="font-display mt-5 text-2xl">Product questions</h2>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                  Need a hand choosing a style? Browse the collection and find
                  the details on each product page.
                </p>
                <Link
                  to="/shop"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#816444] hover:underline dark:text-[#d1b18d]"
                >
                  Browse the shop <FiArrowRight />
                </Link>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#1a1917]">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#f0ede6] text-[#816444] dark:bg-[#302a24] dark:text-[#d1b18d]">
                  <FiPackage />
                </span>
                <h2 className="font-display mt-5 text-2xl">Order updates</h2>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                  Keep an eye on your purchases and delivery details from your
                  orders page.
                </p>
                <Link
                  to="/orders"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#816444] hover:underline dark:text-[#d1b18d]"
                >
                  View your orders <FiArrowRight />
                </Link>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#1a1917]">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#f0ede6] text-[#816444] dark:bg-[#302a24] dark:text-[#d1b18d]">
                  <FiMail />
                </span>
                <h2 className="font-display mt-5 text-2xl">Send a message</h2>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                  Use the form and tell us what you need. We’ll make it easy to
                  get started.
                </p>
              </div>
            </aside>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#1a1917] sm:p-9">
              <h2 className="font-display text-3xl">Send us a note</h2>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                All fields are required.
              </p>
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      required
                      className={inputClass}
                      placeholder="Jane Smith"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className={inputClass}
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-topic" className="mb-2 block text-sm font-medium">
                    What can we help with?
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    required
                    defaultValue=""
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select a topic
                    </option>
                    <option>Product question</option>
                    <option>Order support</option>
                    <option>Returns and shipping</option>
                    <option>Something else</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
                    Your message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows="5"
                    className={`${inputClass} resize-y`}
                    placeholder="Tell us a little more..."
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#211d19] px-7 text-sm font-medium text-white transition hover:bg-[#524435] dark:bg-[#f4eee5] dark:text-[#211d19] dark:hover:bg-white sm:w-auto"
                >
                  Send message <FiArrowRight />
                </button>
                {submitted && (
                  <p role="status" className="text-sm leading-6 text-[#816444] dark:text-[#d1b18d]">
                    Thanks for reaching out. This demo form isn’t connected to
                    a support inbox yet, so your message hasn’t been sent.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
