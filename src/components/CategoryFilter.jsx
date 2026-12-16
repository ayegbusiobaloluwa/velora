const categories = [
  "All",
  "Men",
  "Women",
  "Shoes",
  "Accessories",
];

const CategoryFilter = ({ category, setCategory }) => {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-10">
      {categories.map((item) => (
        <button
          key={item}
          onClick={() => setCategory(item)}
          className={`px-5 py-2 rounded-full border transition ${
            category === item
              ? "bg-black text-white"
              : "bg-white hover:bg-gray-100"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;