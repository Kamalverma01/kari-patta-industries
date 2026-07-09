const categories = [
  "All",
  "Fresh",
  "Powder",
  "Dry",
  "Seeds",
  "Plant",
  "Export",
];

const ProductFilter = ({
  activeCategory,
  setActiveCategory,
}) => {
  return (
    <div className="mb-14 flex flex-wrap justify-center gap-4">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() =>
            setActiveCategory(category)
          }
          className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
            activeCategory === category
              ? "bg-green-700 text-white shadow-lg"
              : "border border-green-300 bg-white text-green-700 hover:bg-green-700 hover:text-white"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default ProductFilter;