import { Link } from "react-router-dom";
import heroImage from "../assets/hero1.jpg";
import products from "../data/products";

const featuredProducts = products.filter((product) =>
  [1, 3, 13].includes(product.id)
);

const Hero = () => {
  return (
    <section className="bg-[#f3f0e9] px-4 pb-8 pt-24 dark:bg-[#171513] sm:px-6 lg:px-8 lg:pb-12 lg:pt-28">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-[#e8e4dc] dark:bg-[#211f1c] lg:min-h-[640px] lg:grid-cols-[0.86fr_1.14fr]">
        <div className="flex flex-col justify-center px-7 py-12 sm:px-12 sm:py-16 lg:px-14 lg:py-20">
          <p className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-[#816444] dark:text-[#d1b18d]">
            <span className="h-px w-8 bg-current" />
            The everyday edit · New arrivals
          </p>
          <h1 className="font-display max-w-xl text-5xl leading-[1.04] text-[#211d19] dark:text-[#f8f4ed] sm:text-6xl lg:text-7xl">
            Good style.
            <br />
            <em>Every day.</em>
          </h1>
          <p className="mt-6 max-w-md text-base leading-8 text-[#625b53] dark:text-[#c4bbb1]">
            Easy layers, standout sneakers and considered details — find the
            pieces that make getting dressed feel like you.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/shop"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#211d19] px-7 text-sm font-medium text-white transition hover:bg-[#524435] dark:bg-[#f4eee5] dark:text-[#211d19] dark:hover:bg-white"
            >
              Shop new arrivals
            </Link>
            <Link
              to="/about"
              className="inline-flex min-h-12 items-center justify-center rounded-full px-4 text-sm font-medium text-[#38312a] underline decoration-[#b4a694] underline-offset-4 transition hover:text-[#816444] dark:text-[#eee7de] dark:hover:text-white"
            >
              Discover VELORA
            </Link>
          </div>
          <p className="mt-10 text-xs font-medium uppercase tracking-[0.16em] text-[#70685f] dark:text-[#bcb2a7]">
            Thoughtfully chosen. Ready to wear on repeat.
          </p>
        </div>

        <div className="group relative min-h-[460px] overflow-hidden bg-[#373b3a] sm:min-h-[560px] lg:min-h-[640px]">
          <img
            src={heroImage}
            alt="A relaxed VELORA look styled for movement"
            className="absolute inset-0 h-full w-full object-cover object-[center_30%] transition duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          <span className="absolute right-4 top-4 rounded-full border border-white/40 bg-black/20 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-sm sm:right-5 sm:top-5">
            VELORA / 01
          </span>
          <p className="absolute bottom-[215px] left-4 max-w-[190px] text-sm font-medium leading-6 text-white sm:left-6 sm:text-base xl:bottom-32">
            Made for all the in-between moments.
          </p>

          <div className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-2 sm:inset-x-5 sm:bottom-5 sm:gap-3 xl:grid-cols-3">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="flex min-w-0 items-center gap-2 rounded-[1.15rem] bg-[#faf9f6]/95 p-2 text-[#211d19] shadow-lg backdrop-blur-sm transition hover:-translate-y-0.5 sm:gap-3 sm:p-3"
              >
                <img
                  src={product.image}
                  alt=""
                  className="h-12 w-12 shrink-0 rounded-lg object-cover sm:h-16 sm:w-16"
                />
                <div className="min-w-0">
                  <p className="truncate text-[10px] uppercase tracking-[0.14em] text-[#816444]">
                    {product.category}
                  </p>
                  <h2 className="mt-0.5 truncate text-[11px] font-semibold sm:text-sm">
                    {product.name}
                  </h2>
                  <span className="mt-1 block text-[11px] font-medium sm:text-xs">
                    ${product.price} <span className="text-[#81786e]">Shop now</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
