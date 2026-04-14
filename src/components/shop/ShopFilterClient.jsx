"use client";

import {useState} from "react";
import {Search} from "lucide-react";
import {useDebounce} from "@hooks/useDebounce";
import ShopCardComponent from "@components/shop/ShopCardComponent";


const QUICK_SELECTS = [
  { label: "Under $50", max: 50 },
  { label: "Under $100", max: 100 },
  { label: "Under $150", max: 150 },
  { label: "All prices", max: Infinity },
];

export default function ShopFilterClient({ products, categories }) {
  const maxProductPrice = Math.max(...products.map((p) => p.price), 0);

  const [search, setSearch] = useState("");
  const [priceLimit, setPriceLimit] = useState(maxProductPrice);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const debouncedSearch = useDebounce(search, 400);

  function toggleCategory(categoryId) {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  }

  function resetFilters() {
    setSearch("");
    setPriceLimit(maxProductPrice);
    setSelectedCategories([]);
  }

  const filtered = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchesPrice = p.price <= priceLimit;
    const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(p.categoryId);
    return matchesSearch && matchesPrice && matchesCategory;
  });

  console.log("filtered", filtered)
  const counts = {};
  products.forEach((p) => {
    const matchesSearch = p.name.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchesPrice = p.price <= priceLimit;
    if (matchesSearch && matchesPrice) {
      counts[p.categoryId] = (counts[p.categoryId] ?? 0) + 1;
    }
  });

  return (
    <div className="mt-8 mx-8 flex w-[85%] flex-col gap-6 lg:flex-row lg:items-start">

      <aside className="w-full lg:w-64 shrink-0 bg-white border border-gray-200 rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <p className="font-semibold text-gray-900">Filters</p>
          <button onClick={resetFilters} className="text-sm text-gray-500 border border-gray-200 rounded-2xl px-3 py-1">
            Reset filters
          </button>
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Price Range</p>
          <p className="text-sm text-gray-700 mt-1">
            $0 — {priceLimit === Infinity || priceLimit >= maxProductPrice ? `$${maxProductPrice}` : `$${priceLimit}`}
            <span className="text-gray-400 ml-1">(no limit)</span>
          </p>
          <input
            type="range"
            min={0}
            max={maxProductPrice}
            value={priceLimit >= maxProductPrice ? maxProductPrice : priceLimit}
            onChange={(e) => setPriceLimit(Number(e.target.value))}
            className="w-full mt-3 accent-gray-900"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>$0</span>
            <span>${maxProductPrice}</span>
          </div>
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Quick Select</p>
          <div className="grid grid-cols-2 gap-2 mt-3">
            {QUICK_SELECTS.map((qs) => {
              const isActive =
                qs.max === Infinity
                  ? priceLimit >= maxProductPrice
                  : priceLimit === qs.max;
              return (
                <button
                  key={qs.label}
                  onClick={() => setPriceLimit(qs.max === Infinity ? maxProductPrice : qs.max)}
                  className={`rounded-xl border px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "bg-gray-900 border-gray-900 text-white"
                      : "bg-white border-gray-200 text-gray-700"
                  }`}
                >
                  {qs.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Categories</p>
          <div className="mt-3 flex flex-col gap-2">
            {categories.map((cat) => {
              const checked = selectedCategories.includes(cat.categoryId);
              const count = counts[cat.categoryId] ?? 0;
              return (
                <label key={cat.categoryId} className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCategory(cat.categoryId)}
                      className="w-4 h-4 rounded accent-gray-900"
                    />
                    <span className="text-sm text-gray-700">{cat.name}</span>
                  </div>
                  <span className="text-sm text-gray-400">{count}</span>
                </label>
              );
            })}
          </div>
          <p className="text-xs text-gray-400 mt-3">Select none to include all categories.</p>
        </div>
      </aside>

      <div className="flex-1">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filtered.length}</span> products{" "}
            <span className="text-gray-400">(of {products.length})</span>
          </p>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search by product name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5  border-gray-200 rounded-xl text-sm text-gray-900 bg-white outline-none border-1 focus:border-lime-400"
            />
          </div>
        </div>

        {filtered.length === 0 && (
          <div className="mt-6 border border-gray-200 rounded-2xl py-20 flex flex-col items-center gap-3 text-center">
            <p className="text-base font-semibold text-gray-900">No products match these filters</p>
            <p className="text-sm text-gray-500">Try raising the price limit or clearing category filters.</p>
            <button
              onClick={resetFilters}
              className="mt-2 px-6 py-2.5 bg-gray-900 rounded-xl text-sm font-semibold text-white"
            >
              Reset all filters
            </button>
          </div>
        )}

        {filtered.length > 0 && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((product) => (
              <ShopCardComponent key={product.productId} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}