import products from "./productsData";

const brandCycle = [
  "Kari Patta Naturals",
  "FreshLeaf Collective",
  "Farm Root Organics",
  "Leaf & Co.",
  "Green Harvest",
];

const priceCycle = [149, 179, 199, 229, 249, 269, 289, 309, 329, 349, 369, 389];

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const toNumber = (value) => Number(String(value).replace(/[^0-9.]/g, "")) || 0;

const toTitleCase = (value) =>
  String(value)
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");

export const formatPrice = (value) => currencyFormatter.format(Number(value) || 0);

export const catalogProducts = products.map((product, index) => {
  const price = product.price ?? priceCycle[index % priceCycle.length];
  const oldPrice = product.oldPrice ?? Math.round(price + 70 + index * 4);
  const discount = product.discount ?? `${Math.max(10, Math.round(((oldPrice - price) / oldPrice) * 100))}% OFF`;
  const availability = product.availability ?? (index % 5 === 4 ? "Out of Stock" : "In Stock");
  const rating = Number.parseFloat(Number(product.rating || 4.5).toFixed(1));

  return {
    ...product,
    index,
    brand: product.brand ?? brandCycle[index % brandCycle.length],
    price,
    oldPrice,
    discount,
    availability,
    stockStatus: product.stockStatus ?? availability,
    reviews: product.reviews ?? 82 + index * 13,
    rating,
    badge: product.tag ?? "Trending",
    name: product.name ? toTitleCase(product.name) : product.name,
  };
});

const featuredProducts = [...catalogProducts].sort((left, right) => right.reviews - left.reviews || right.rating - left.rating).slice(0, 5);
const trendingProducts = [...catalogProducts].sort((left, right) => right.rating - left.rating || right.index - left.index).slice(0, 4);
const newArrivals = [...catalogProducts].sort((left, right) => right.index - left.index).slice(0, 4);
const bestSellers = [...catalogProducts].sort((left, right) => right.reviews - left.reviews || right.rating - left.rating).slice(0, 5);

export const productCollections = [
//   {
//     key: "featured",
//     title: "Featured Products",
//     description: "High-confidence picks with strong ratings, solid demand, and premium presentation.",
//     products: featuredProducts,
//   },
//   {
//     key: "trending",
//     title: "Trending Now",
//     description: "Fast-moving products that shoppers are exploring the most right now.",
//     products: trendingProducts,
//   },
//   {
//     key: "new-arrivals",
//     title: "New Arrivals",
//     description: "Fresh additions to the catalog, surfaced in the order they joined the lineup.",
//     products: newArrivals,
//   },
//   {
//     key: "best-sellers",
//     title: "Best Sellers",
//     description: "Top-reviewed products with consistent engagement and repeat demand.",
//     products: bestSellers,
//   },
];

export const filterOptions = {
  categories: ["All", ...new Set(catalogProducts.map((product) => product.category))],
  brands: ["All", ...new Set(catalogProducts.map((product) => product.brand))],
  availability: ["All", "In Stock", "Out of Stock"],
  ratings: [
    { label: "4.5 & above", value: 4.5 },
    { label: "4.0 & above", value: 4 },
    { label: "3.5 & above", value: 3.5 },
  ],
  priceBands: [
    { label: "Under ₹200", value: "under-200", min: 0, max: 199 },
    { label: "₹200 - ₹299", value: "200-299", min: 200, max: 299 },
    { label: "₹300 - ₹399", value: "300-399", min: 300, max: 399 },
    { label: "₹400+", value: "400-plus", min: 400, max: Number.POSITIVE_INFINITY },
  ],
  discounts: [
    { label: "10% & above", value: 10 },
    { label: "20% & above", value: 20 },
    { label: "30% & above", value: 30 },
  ],
  sortOptions: [
    { label: "Featured", value: "featured" },
    { label: "Price: Low to High", value: "price-asc" },
    { label: "Price: High to Low", value: "price-desc" },
    { label: "Rating: High to Low", value: "rating-desc" },
    { label: "Reviews: High to Low", value: "reviews-desc" },
    { label: "Newest First", value: "newest" },
  ],
};

export const filterCatalogProducts = (items, filters) => {
  const selectedCategory = filters.category ?? "All";
  const selectedBrand = filters.brand ?? "All";
  const selectedAvailability = filters.availability ?? "All";
  const hasCategoryFilter = selectedCategory !== "All";
  const hasBrandFilter = selectedBrand !== "All";
  const minPrice = Number.isFinite(filters.minPrice) ? filters.minPrice : 0;
  const maxPrice = Number.isFinite(filters.maxPrice) ? filters.maxPrice : Number.POSITIVE_INFINITY;
  const [safeMinPrice, safeMaxPrice] = minPrice <= maxPrice ? [minPrice, maxPrice] : [maxPrice, minPrice];

  return items.filter((product) => {
    const matchesCategory = !hasCategoryFilter || product.category === selectedCategory;
    const matchesBrand = !hasBrandFilter || product.brand === selectedBrand;
    const matchesAvailability = selectedAvailability === "All" || product.availability === selectedAvailability;
    const matchesRating = !filters.rating || product.rating >= filters.rating;
    const matchesPrice = product.price >= safeMinPrice && product.price <= safeMaxPrice;
    const matchesDiscount = !filters.discount || toNumber(product.discount) >= filters.discount;

    return matchesCategory && matchesBrand && matchesAvailability && matchesRating && matchesPrice && matchesDiscount;
  });
};

export const sortCatalogProducts = (items, sortBy) => {
  const sortedItems = [...items];

  switch (sortBy) {
    case "price-asc":
      return sortedItems.sort((left, right) => left.price - right.price);
    case "price-desc":
      return sortedItems.sort((left, right) => right.price - left.price);
    case "rating-desc":
      return sortedItems.sort((left, right) => right.rating - left.rating || right.reviews - left.reviews);
    case "reviews-desc":
      return sortedItems.sort((left, right) => right.reviews - left.reviews || right.rating - left.rating);
    case "newest":
      return sortedItems.sort((left, right) => right.index - left.index);
    case "featured":
    default:
      return sortedItems.sort((left, right) => right.rating - left.rating || right.reviews - left.reviews || left.index - right.index);
  }
};
