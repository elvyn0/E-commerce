import React, { useContext, useEffect, useMemo, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import assets from "../assets/assets";
import Title from "../components/Title";
import ProductItems from "../components/ProductItems";
import ProductCardSkeleton from "../components/ProductCardSkeleton";
import RevealCard from "../components/RevealCard";

const COLLECTION_SIZES =
  "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw";

const CATEGORY_OPTIONS = [
  { value: "men", label: "Men" },
  { value: "women", label: "Women" },
  { value: "kids", label: "Kids" },
];

const SUBCATEGORY_OPTIONS = [
  { value: "Topwear", label: "Topwear" },
  { value: "Bottomwear", label: "Bottomwear" },
  { value: "winterwear", label: "Winterwear" },
];

function FilterGroup({ title, options, selected, onToggle }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <p className="mb-3 text-xs font-semibold tracking-wider text-gray-800 uppercase">
        {title}
      </p>
      <div className="flex flex-col gap-2.5 text-sm text-gray-600">
        {options.map((opt) => {
          const isChecked = selected.includes(opt.value);
          return (
            <label
              key={opt.value}
              className="flex items-center gap-2.5 cursor-pointer select-none hover:text-black transition-colors"
            >
              <input
                type="checkbox"
                value={opt.value}
                checked={isChecked}
                onChange={onToggle}
                className="h-3.5 w-3.5 rounded border-gray-300 accent-black cursor-pointer"
              />
              <span className={isChecked ? "font-medium text-gray-900" : ""}>
                {opt.label}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

function Collection() {
  const {
    products,
    isProductsLoading,
    search,
    setSearch,
    showSearch,
  } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relevant");
  const [showScrollTop, setShowScrollTop] = useState(false);

  const toggleValue = (setter) => (e) => {
    const value = e.target.value;
    setter((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const toggleCategory = toggleValue(setCategory);
  const toggleSubCategory = toggleValue(setSubCategory);

  const clearAllFilters = () => {
    setCategory([]);
    setSubCategory([]);
    if (showSearch && search) {
      setSearch("");
    }
  };

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filterProducts = useMemo(() => {
    let productsCopy = products.slice();

    if (showSearch && search) {
      const query = search.toLowerCase();
      productsCopy = productsCopy.filter((item) =>
        item.name?.toLowerCase().includes(query)
      );
    }

    if (category.length > 0) {
      const selectedCats = category.map((c) => c.toLowerCase());
      productsCopy = productsCopy.filter((item) =>
        selectedCats.includes(item.category?.toLowerCase())
      );
    }

    if (subCategory.length > 0) {
      const selectedSubs = subCategory.map((s) => s.toLowerCase());
      productsCopy = productsCopy.filter((item) =>
        selectedSubs.includes(item.subCategory?.toLowerCase())
      );
    }

    if (sortType === "low-high") {
      productsCopy.sort((a, b) => a.price - b.price);
    } else if (sortType === "high-low") {
      productsCopy.sort((a, b) => b.price - a.price);
    }

    return productsCopy;
  }, [products, showSearch, search, category, subCategory, sortType]);

  const activeSearch = showSearch && search.trim() ? search.trim() : "";
  const activeFilterCount =
    category.length + subCategory.length + (activeSearch ? 1 : 0);

  const getLabel = (options, value) =>
    options.find((opt) => opt.value === value)?.label || value;

  return (
    <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 pt-8 pb-16 border-t border-gray-200">
      {/* Sidebar Filters */}
      <aside className="w-full sm:w-60 sm:flex-shrink-0 sm:sticky sm:top-6 sm:self-start">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setShowFilter((prev) => !prev)}
            aria-expanded={showFilter}
            className="my-1 text-lg font-medium tracking-wide text-gray-800 flex items-center gap-2 cursor-pointer sm:cursor-default"
          >
            <span>FILTERS</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex items-center justify-center rounded-full bg-black text-white text-[11px] font-medium h-5 min-w-5 px-1.5">
                {activeFilterCount}
              </span>
            )}
            <img
              className={`h-3 sm:hidden transition-transform duration-300 ${
                showFilter ? "rotate-90" : ""
              }`}
              src={assets.dropdown_icon}
              alt=""
            />
          </button>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs text-gray-500 underline underline-offset-4 hover:text-black transition-colors cursor-pointer"
            >
              Clear all
            </button>
          )}
        </div>

        <div
          className={`flex flex-col gap-4 overflow-hidden transition-all duration-300 ease-in-out sm:mt-4 sm:max-h-none sm:opacity-100 ${
            showFilter
              ? "max-h-[520px] opacity-100 mt-4"
              : "max-h-0 opacity-0 sm:overflow-visible"
          }`}
        >
          <FilterGroup
            title="Categories"
            options={CATEGORY_OPTIONS}
            selected={category}
            onToggle={toggleCategory}
          />
          <FilterGroup
            title="Type"
            options={SUBCATEGORY_OPTIONS}
            selected={subCategory}
            onToggle={toggleSubCategory}
          />
        </div>
      </aside>

      {/* Right Side Collections Area */}
      <main className="flex-1 min-w-0">
        {/* Collections Header & Sort Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <div>
            <div className="text-xl sm:text-2xl [&>div]:mb-1">
              <Title text1={"ALL"} text2={"COLLECTIONS"} />
            </div>
            <p className="text-xs text-gray-500">
              {isProductsLoading && products.length === 0
                ? "Loading collection..."
                : `Showing ${filterProducts.length} ${
                    filterProducts.length === 1 ? "product" : "products"
                  }`}
            </p>
          </div>

          <select
            aria-label="Sort products"
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
            className="self-start sm:self-auto rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 hover:border-gray-400 focus:border-black focus:outline-none transition-colors cursor-pointer"
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>

        {/* Active Filter Chips */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {category.map((cat) => (
              <button
                key={`cat-${cat}`}
                type="button"
                onClick={() =>
                  setCategory((prev) => prev.filter((item) => item !== cat))
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs text-gray-700 hover:border-gray-400 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <span>{getLabel(CATEGORY_OPTIONS, cat)}</span>
                <span aria-hidden="true" className="text-gray-400">
                  ×
                </span>
              </button>
            ))}
            {subCategory.map((sub) => (
              <button
                key={`sub-${sub}`}
                type="button"
                onClick={() =>
                  setSubCategory((prev) => prev.filter((item) => item !== sub))
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs text-gray-700 hover:border-gray-400 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <span>{getLabel(SUBCATEGORY_OPTIONS, sub)}</span>
                <span aria-hidden="true" className="text-gray-400">
                  ×
                </span>
              </button>
            ))}
            {activeSearch && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs text-gray-700 hover:border-gray-400 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <span>Search: “{activeSearch}”</span>
                <span aria-hidden="true" className="text-gray-400">
                  ×
                </span>
              </button>
            )}
          </div>
        )}

        {/* Product Grid */}
        {isProductsLoading && filterProducts.length === 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 gap-y-8">
            {Array.from({ length: 8 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}
          </div>
        ) : filterProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50/60 py-16 px-4 text-center">
            <p className="text-base font-medium text-gray-800">
              No products match your selection
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Try removing some filters or clearing your search query.
            </p>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-5 rounded-md bg-black px-5 py-2.5 text-xs font-medium tracking-wider text-white uppercase hover:bg-gray-800 transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 gap-y-8">
            {filterProducts.map((item, index) => (
              <RevealCard
                key={item._id || index}
                immediate={index < 4}
                delayMs={(index % 4) * 55}
              >
                <ProductItems
                  id={item._id}
                  image={item.image}
                  name={item.name}
                  price={item.price}
                  priority={index < 4}
                  sizes={COLLECTION_SIZES}
                />
              </RevealCard>
            ))}
          </div>
        )}
      </main>

      {/* Smooth Back-to-Top Button */}
      <button
        type="button"
        aria-label="Scroll back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 z-30 flex items-center gap-1.5 rounded-full bg-black/90 px-4 py-2.5 text-xs font-medium tracking-wide text-white shadow-lg backdrop-blur-sm hover:bg-black transition-all duration-300 cursor-pointer ${
          showScrollTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <span aria-hidden="true">↑</span>
        <span>Top</span>
      </button>
    </div>
  );
}

export default Collection;
