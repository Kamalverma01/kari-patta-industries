import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronRight, FaTimes } from "react-icons/fa";
import ProductListingCard from "./ProductListingCard";
import ProductGrid from "./ProductGrid";
import {
  catalogProducts,
  filterCatalogProducts,
  filterOptions,
  formatPrice,
  sortCatalogProducts,
} from "./productCatalog";

const PRICE_MIN = 0;
const PRICE_MAX = 10000;

const defaultFilters = {
  category: "All",
  priceBand: "all",
  minPrice: PRICE_MIN,
  maxPrice: PRICE_MAX,
  rating: 0,
  availability: "All",
  discount: 0,
  sort: "featured",
};

const ProductListingPage = () => {
  const [filters, setFilters] = useState(defaultFilters);

  const activePriceBand = filterOptions.priceBands.find((band) => band.value === filters.priceBand);

  const filteredProducts = useMemo(() => {
    const matches = filterCatalogProducts(catalogProducts, filters);
    return sortCatalogProducts(matches, filters.sort);
  }, [filters]);

  const clearFilters = () => setFilters({ ...defaultFilters });

  const updateFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }));

  const handlePriceBandChange = (value) => {
    if (value === "all") {
      setFilters((current) => ({
        ...current,
        priceBand: "all",
        minPrice: PRICE_MIN,
        maxPrice: PRICE_MAX,
      }));
      return;
    }

    const band = filterOptions.priceBands.find((option) => option.value === value);
    if (!band) {
      return;
    }

    const bandMax = Number.isFinite(band.max) ? band.max : PRICE_MAX;

    setFilters((current) => ({
      ...current,
      priceBand: value,
      minPrice: Math.max(PRICE_MIN, band.min),
      maxPrice: Math.min(PRICE_MAX, bandMax),
    }));
  };

  const handleMinPriceChange = (value) => {
    const minPrice = Number(value);

    setFilters((current) => ({
      ...current,
      priceBand: "all",
      minPrice,
      maxPrice: Math.max(current.maxPrice, minPrice),
    }));
  };

  const handleMaxPriceChange = (value) => {
    const maxPrice = Number(value);

    setFilters((current) => ({
      ...current,
      priceBand: "all",
      maxPrice,
      minPrice: Math.min(current.minPrice, maxPrice),
    }));
  };

  const minProductPrice = Math.min(...catalogProducts.map((product) => product.price));

  return (
    <div className="min-h-screen bg-[#f7fbf4] px-4 py-6 text-gray-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1800px] rounded-[32px] border border-green-100 bg-white p-4 shadow-[0_25px_70px_rgba(22,163,74,0.08)] sm:p-6 lg:p-8">
        <div className="mb-6 flex flex-col gap-4 border-b border-green-50 pb-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-green-700">
              <Link to="/" className="hover:text-green-800">
                Home
              </Link>
              <FaChevronRight className="text-[0.65rem] text-green-300" />
              <span className="text-gray-500">Products</span>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-green-600">Catalog</p>
              <h1 className="mt-2 text-3xl font-black text-gray-900 sm:text-4xl">Product Listing</h1>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
                Browse the curated product catalog with filters for price, rating, availability, discount, and sorting.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-[24px] border border-green-100 bg-green-50/70 px-4 py-3 text-sm font-semibold text-green-700">
            <span>{filteredProducts.length} Products</span>
            <span className="hidden h-4 w-px bg-green-200 sm:block" />
            <span>Prices from {formatPrice(minProductPrice)}</span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[290px_minmax(0,1fr)] xl:gap-8">
          <aside className="h-fit max-h-[calc(100vh-7rem)] overflow-y-auto rounded-[28px] border border-green-100 bg-[#f8fcf6] p-4 pr-3 shadow-sm lg:sticky lg:top-28 lg:p-5 lg:pr-4">
            <div className="flex items-center justify-between gap-3 border-b border-green-100 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-green-600">Filters</p>
                <h2 className="mt-1 text-xl font-bold text-gray-900">Refine Products</h2>
              </div>

              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-3 py-2 text-xs font-semibold text-green-700 transition hover:border-green-300 hover:bg-green-50"
              >
                <FaTimes /> Clear Filters
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm">
              <div className="rounded-[22px] border border-green-100 bg-white p-4">
                <label className="text-xs font-semibold uppercase tracking-[0.24em] text-green-600">Categories</label>
                <select
                  value={filters.category}
                  onChange={(event) => updateFilter("category", event.target.value)}
                  className="mt-3 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-green-300 focus:ring-2 focus:ring-green-100"
                >
                  {filterOptions.categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="rounded-[22px] border border-green-100 bg-white p-4">
                <label className="text-xs font-semibold uppercase tracking-[0.24em] text-green-600">Price</label>
                <select
                  value={filters.priceBand}
                  onChange={(event) => handlePriceBandChange(event.target.value)}
                  className="mt-3 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-green-300 focus:ring-2 focus:ring-green-100"
                >
                  <option value="all">All Prices</option>
                  {filterOptions.priceBands.map((band) => (
                    <option key={band.value} value={band.value}>
                      {band.label}
                    </option>
                  ))}
                </select>

                <div className="mt-4 rounded-2xl border border-green-100 bg-[#f8fcf6] p-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-green-700">
                    <span>From {formatPrice(filters.minPrice)}</span>
                    <span>To {formatPrice(filters.maxPrice)}</span>
                  </div>

                  <div className="mt-3 space-y-3">
                    {/* <input
                      type="range"
                      min={PRICE_MIN}
                      max={PRICE_MAX}
                      value={filters.minPrice}
                      onChange={(event) => handleMinPriceChange(event.target.value)}
                      className="h-2 w-full cursor-pointer accent-green-700"
                    /> */}
                    <input
                      type="range"
                      min={PRICE_MIN}
                      max={PRICE_MAX}
                      value={filters.maxPrice}
                      onChange={(event) => handleMaxPriceChange(event.target.value)}
                      className="h-2 w-full cursor-pointer accent-green-700"
                    />
                  </div>
                </div>
              </div>

              <ButtonGroup
                title="Rating"
                options={filterOptions.ratings}
                value={filters.rating}
                onChange={(value) => updateFilter("rating", value)}
                getLabel={(rating) => rating.label}
                getValue={(rating) => rating.value}
              />

              <ButtonGroup
                title="Availability"
                options={filterOptions.availability}
                value={filters.availability}
                onChange={(value) => updateFilter("availability", value)}
              />

              <ButtonGroup
                title="Discount"
                options={filterOptions.discounts}
                value={filters.discount}
                onChange={(value) => updateFilter("discount", value)}
                getLabel={(discount) => discount.label}
                getValue={(discount) => discount.value}
              />

              <div className="rounded-[22px] border border-green-100 bg-white p-4">
                <label className="text-xs font-semibold uppercase tracking-[0.24em] text-green-600">Sort</label>
                <select
                  value={filters.sort}
                  onChange={(event) => updateFilter("sort", event.target.value)}
                  className="mt-3 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-green-300 focus:ring-2 focus:ring-green-100"
                >
                  {filterOptions.sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {activePriceBand && filters.priceBand !== "all" ? (
                <div className="rounded-[22px] border border-green-100 bg-green-50/80 p-4 text-xs font-semibold text-green-700">
                  Active price band: {activePriceBand.label}
                </div>
              ) : null}
            </div>
          </aside>

          <main className="min-w-0">
            <div className="mb-5 flex flex-col gap-4 rounded-[28px] border border-green-100 bg-[#f8fcf6] p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-green-600">Product Count</div>
                <div className="mt-2 text-lg font-bold text-gray-900">{filteredProducts.length} items available</div>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <label className="text-xs font-semibold uppercase tracking-[0.24em] text-green-600">Sort Dropdown</label>
                <select
                  value={filters.sort}
                  onChange={(event) => updateFilter("sort", event.target.value)}
                  className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-green-300 focus:ring-2 focus:ring-green-100"
                >
                  {filterOptions.sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <ProductGrid
              className="product-listing-grid"
              products={filteredProducts}
              renderItem={(product) => <ProductListingCard key={product.id} product={product} />}
            />

            {filteredProducts.length === 0 ? (
              <div className="mt-6 rounded-[28px] border border-dashed border-green-200 bg-green-50/70 p-10 text-center text-gray-600">
                No products match the selected filters. Try clearing the filters to see the full catalog.
              </div>
            ) : null}
          </main>
        </div>
      </div>
    </div>
  );
};

const ButtonGroup = ({ title, options, value, onChange, getLabel = (option) => option, getValue = (option) => option }) => {
  return (
    <div className="rounded-[22px] border border-green-100 bg-white p-4">
      <div className="text-xs font-semibold uppercase tracking-[0.24em] text-green-600">{title}</div>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => {
          const optionValue = getValue(option);
          const active = value === optionValue;

          return (
            <button
              key={String(optionValue)}
              type="button"
              onClick={() => onChange(optionValue)}
              className={`rounded-full px-3 py-2 text-xs font-semibold transition ${
                active
                  ? "bg-green-700 text-white shadow-lg shadow-green-100"
                  : "border border-gray-200 bg-white text-gray-700 hover:border-green-200 hover:bg-green-50 hover:text-green-700"
              }`}
            >
              {getLabel(option)}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ProductListingPage;
