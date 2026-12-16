import { Link } from "react-router-dom";
import { FiArrowUpRight, FiHeart, FiLayers, FiSun } from "react-icons/fi";
import heroImage from "../assets/hero1.jpg";
import womenImage from "../assets/categories/women.jpg";

const values = [
  {
    icon: <FiLayers />,
    title: "Less, but better",
    description:
      "A thoughtful edit of the pieces you reach for again and again.",
  },
  {
    icon: <FiHeart />,
    title: "Made to feel like you",
    description:
      "Personal style should feel effortless, never like a uniform.",
  },
  {
    icon: <FiSun />,
    title: "For every kind of day",
    description:
      "Versatile essentials that move easily from one moment to the next.",
  },
];

const About = () => {
  return (
    <main className="bg-[#faf9f6] text-[#211d19] dark:bg-[#11100f] dark:text-white">
      <section className="px-6 pb-16 pt-32 sm:pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#816444] dark:text-[#d1b18d]">
              A little about us
            </p>
            <h1 className="font-display mt-5 text-5xl leading-[1.08] sm:text-6xl lg:text-7xl">
              Style that leaves room for <em>you.</em>
            </h1>
            <p className="mt-7 max-w-xl leading-8 text-[#625b53] dark:text-[#c4bbb1]">
              VELORA is a place for pieces that feel as good as they look.
              We bring together modern essentials, easy silhouettes, and
              considered details to make getting dressed feel a little more
              like yourself.
            </p>
            <p className="mt-5 max-w-xl leading-8 text-[#625b53] dark:text-[#c4bbb1]">
              No complicated rules. No chasing every trend. Just a growing
              collection designed to find its way into your everyday.
            </p>
            <Link
              to="/shop"
              className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#211d19] px-7 text-sm font-medium text-white transition hover:bg-[#524435] dark:bg-[#f4eee5] dark:text-[#211d19] dark:hover:bg-white"
            >
              Explore the collection
              <FiArrowUpRight />
            </Link>
          </div>

          <div className="relative min-h-[440px] overflow-hidden rounded-[2rem] bg-[#e8e4dc] sm:min-h-[560px]">
            <img
              src={heroImage}
              alt="A relaxed everyday look from VELORA"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-7 left-7 max-w-xs text-white">
              <p className="font-display text-3xl">Wear it your way.</p>
              <p className="mt-2 text-sm text-white/80">
                The best style is the one that feels like yours.
              </p>
            </div>
            <img
              src={womenImage}
              alt=""
              className="absolute -bottom-7 right-5 h-36 w-28 rounded-xl border-4 border-[#faf9f6] object-cover shadow-xl dark:border-[#11100f] sm:right-8 sm:h-48 sm:w-36"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#f0ede6] px-6 py-20 dark:bg-[#1a1917] sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#816444] dark:text-[#d1b18d]">
              What matters to us
            </p>
            <h2 className="font-display mt-3 text-4xl sm:text-5xl">
              Thoughtful by design.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-2xl border border-black/5 bg-white p-7 dark:border-white/10 dark:bg-[#211f1c] sm:p-9"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#f0ede6] text-[#816444] dark:bg-[#302a24] dark:text-[#d1b18d]">
                  {value.icon}
                </span>
                <h3 className="font-display mt-6 text-2xl">{value.title}</h3>
                <p className="mt-3 leading-7 text-gray-600 dark:text-gray-300">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
