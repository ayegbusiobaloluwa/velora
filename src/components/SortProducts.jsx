const SortProducts = ({ sort, setSort }) => {
  return (
    <div className="flex justify-end mb-8">
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
      >
        <option value="featured">Featured</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
        <option value="rating">Highest Rated</option>
      </select>
    </div>
  );
};

export default SortProducts;