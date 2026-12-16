import { Link } from "react-router-dom";

const Policies = () => {
  return (
    <main className="bg-[#faf9f6] px-6 pb-20 pt-32 text-[#211d19] dark:bg-[#11100f] dark:text-white">
      <article className="mx-auto max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#816444] dark:text-[#d1b18d]">
          The important details
        </p>
        <h1 className="font-display mt-4 text-5xl">Store policies</h1>
        <p className="mt-5 leading-7 text-gray-600 dark:text-gray-300">
          VELORA is a demonstration storefront. No payment is processed, and
          contact or newsletter forms do not send or store submissions. Replace
          this page with your approved store policies before accepting real
          orders.
        </p>

        <section id="privacy" className="scroll-mt-28 border-t border-gray-200 py-9 dark:border-gray-800">
          <h2 className="font-display text-3xl">Privacy</h2>
          <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
            Account names and email addresses are stored in the local SQLite
            database for this demo. Passwords are stored as salted scrypt
            hashes, and sign-in sessions use HTTP-only cookies. Cart and
            wishlist preferences may be saved in this browser. Do not enter
            payment information; checkout is not connected to a payment
            provider.
          </p>
        </section>

        <section id="terms" className="scroll-mt-28 border-t border-gray-200 py-9 dark:border-gray-800">
          <h2 className="font-display text-3xl">Terms</h2>
          <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
            Product listings, prices, shipping estimates, and order tracking
            are for demonstration only. An order placed here is not a real
            purchase and no goods will be shipped.
          </p>
        </section>

        <div className="border-t border-gray-200 pt-7 dark:border-gray-800">
          <Link
            to="/contact"
            className="text-sm font-medium text-[#816444] underline underline-offset-4 dark:text-[#d1b18d]"
          >
            Questions? Visit our contact page.
          </Link>
        </div>
      </article>
    </main>
  );
};

export default Policies;
