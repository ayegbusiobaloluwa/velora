const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="max-w-md mx-auto mb-12">
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border border-gray-300 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-black"
      />
    </div>
  );
};

export default SearchBar;