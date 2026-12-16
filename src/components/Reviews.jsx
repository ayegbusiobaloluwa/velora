import { useEffect, useMemo, useState } from "react";
import { FaStar } from "react-icons/fa";
import {
  FiMessageSquare,
  FiSend,
} from "react-icons/fi";

const defaultReviews = {
  1: [
    {
      id: "default-1",
      name: "John Doe",
      rating: 5,
      comment: "Amazing quality! Highly recommended.",
      date: "2026-08-20",
    },
    {
      id: "default-2",
      name: "Sarah Smith",
      rating: 4,
      comment: "Very comfortable and arrived quickly.",
      date: "2026-08-18",
    },
  ],
};

const Reviews = ({ productId }) => {
  const storageKey = `veloraReviews-${productId}`;

  const [reviews, setReviews] = useState(() => {
    const savedReviews = localStorage.getItem(storageKey);

    if (savedReviews) {
      return JSON.parse(savedReviews);
    }

    return defaultReviews[productId] || [];
  });

  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      storageKey,
      JSON.stringify(reviews)
    );
  }, [reviews, storageKey]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) {
      return "0.0";
    }

    const total = reviews.reduce(
      (sum, review) => sum + Number(review.rating),
      0
    );

    return (total / reviews.length).toFixed(1);
  }, [reviews]);

  const submitReview = (e) => {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) {
      return;
    }

    const newReview = {
      id: Date.now(),
      name: name.trim(),
      rating,
      comment: comment.trim(),
      date: new Date().toISOString(),
    };

    setReviews((prevReviews) => [
      newReview,
      ...prevReviews,
    ]);

    setName("");
    setComment("");
    setRating(5);
    setHoverRating(0);
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <section className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-gray-900 dark:text-white">

      <div className="max-w-7xl mx-auto px-6 py-24">

        {/* Header */}
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 mb-16">

          <div>

            <p className="text-sm uppercase tracking-[5px] text-gray-500 dark:text-gray-400">
              Customer Feedback
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mt-3">
              Reviews
            </h2>

            <p className="text-gray-500 dark:text-gray-400 mt-5 leading-7 max-w-md">
              See what customers think about this product
              and share your own experience.
            </p>

          </div>

          {/* Rating Summary */}
          <div className="flex items-center lg:justify-end">

            <div className="text-center sm:text-left">

              <p className="text-5xl font-bold">
                {averageRating}
              </p>

              <div className="flex justify-center sm:justify-start gap-1 text-yellow-500 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} size={16} />
                ))}
              </div>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Based on {reviews.length}{" "}
                {reviews.length === 1
                  ? "review"
                  : "reviews"}
              </p>

            </div>

          </div>

        </div>

        {/* Review Area */}
        <div className="grid lg:grid-cols-2 gap-12">

          {/* Write Review */}
          <div className="border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-8">

            <div className="flex items-center gap-3 mb-7">

              <div className="w-11 h-11 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
                <FiMessageSquare />
              </div>

              <div>

                <h3 className="text-xl font-semibold">
                  Write a Review
                </h3>

                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Share your experience with this product.
                </p>

              </div>

            </div>

            <form onSubmit={submitReview}>

              {/* Name */}
              <div className="mb-5">

                <label className="block text-sm font-medium mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  required
                  className="w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 p-4 rounded-xl outline-none focus:border-black dark:focus:border-white transition"
                />

              </div>

              {/* Rating */}
              <div className="mb-5">

                <label className="block text-sm font-medium mb-3">
                  Your Rating
                </label>

                <div className="flex items-center gap-2">

                  {[1, 2, 3, 4, 5].map((star) => (

                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() =>
                        setHoverRating(star)
                      }
                      onMouseLeave={() =>
                        setHoverRating(0)
                      }
                      className="p-1 hover:scale-110 transition"
                      aria-label={`Rate ${star} out of 5`}
                    >
                      <FaStar
                        size={24}
                        className={
                          star <=
                          (hoverRating || rating)
                            ? "text-yellow-500"
                            : "text-gray-300 dark:text-gray-700"
                        }
                      />
                    </button>

                  ))}

                  <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                    {rating}/5
                  </span>

                </div>

              </div>

              {/* Comment */}
              <div className="mb-6">

                <label className="block text-sm font-medium mb-2">
                  Your Review
                </label>

                <textarea
                  placeholder="Tell us about your experience..."
                  value={comment}
                  onChange={(e) =>
                    setComment(e.target.value)
                  }
                  required
                  className="w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 p-4 rounded-xl outline-none focus:border-black dark:focus:border-white transition h-36 resize-none"
                />

              </div>

              {/* Success */}
              {submitted && (
                <div className="mb-5 p-4 rounded-xl bg-gray-100 dark:bg-gray-900 text-sm font-medium">
                  ✓ Your review has been submitted.
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black px-6 py-4 rounded-full font-medium hover:opacity-80 transition"
              >
                Submit Review
                <FiSend />
              </button>

            </form>

          </div>

          {/* Reviews List */}
          <div>

            <div className="flex items-center justify-between mb-7">

              <div>
                <p className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">
                  Verified Experiences
                </p>

                <h3 className="text-xl font-semibold mt-1">
                  Customer Reviews
                </h3>
              </div>

              <span className="text-sm text-gray-500 dark:text-gray-400">
                {reviews.length} total
              </span>

            </div>

            <div className="space-y-5">

              {reviews.length === 0 ? (

                <div className="border border-gray-200 dark:border-gray-800 rounded-3xl p-10 text-center">

                  <FiMessageSquare
                    size={28}
                    className="mx-auto text-gray-400"
                  />

                  <p className="font-medium mt-4">
                    No reviews yet
                  </p>

                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    Be the first to review this product.
                  </p>

                </div>

              ) : (

                reviews.map((review) => (

                  <article
                    key={review.id}
                    className="border border-gray-200 dark:border-gray-800 rounded-2xl p-6"
                  >

                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">

                      <div>

                        <h4 className="font-semibold">
                          {review.name}
                        </h4>

                        <div className="flex gap-1 mt-2">

                          {[1, 2, 3, 4, 5].map(
                            (star) => (
                              <FaStar
                                key={star}
                                size={14}
                                className={
                                  star <= review.rating
                                    ? "text-yellow-500"
                                    : "text-gray-300 dark:text-gray-700"
                                }
                              />
                            )
                          )}

                        </div>

                      </div>

                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {formatDate(review.date)}
                      </span>

                    </div>

                    <p className="text-gray-600 dark:text-gray-400 leading-7 mt-5">
                      {review.comment}
                    </p>

                  </article>

                ))

              )}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Reviews;