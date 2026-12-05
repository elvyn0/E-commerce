import axios from "axios";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { currency } from "../App";
import backendUrl from "../api/backendUrl";
import { toast } from "react-toastify";

const optimizeThumbUrl = (url) => {
  if (!url || typeof url !== "string") return "";
  if (!url.includes("res.cloudinary.com") || !url.includes("/image/upload/")) {
    return url;
  }
  return url.replace("/image/upload/", "/image/upload/f_auto,q_auto,c_limit,w_160/");
};

const List = ({ token }) => {
  const [list, setList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const fetchList = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(backendUrl + "/api/product/list");

      if (response.data.success) {
        setList(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const removeProduct = async (id) => {
    try {
      setRemovingId(id);
      const response = await axios.post(
        backendUrl + "/api/product/remove",
        { id },
        { headers: { token } }
      );
      if (response.data.success) {
        toast.success(response.data.message);
        await fetchList();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setRemovingId(null);
    }
  };

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const filteredList = useMemo(() => {
    return list.filter((item) => {
      const matchesCategory =
        categoryFilter === "all" ||
        item.category?.toLowerCase() === categoryFilter;
      const matchesSearch =
        !searchQuery.trim() ||
        item.name?.toLowerCase().includes(searchQuery.trim().toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [list, categoryFilter, searchQuery]);

  return (
    <div>
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">
            All Products
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-gray-500">
            {isLoading
              ? "Loading catalog..."
              : `Showing ${filteredList.length} of ${list.length} products`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 placeholder:text-gray-400 focus:border-black focus:outline-none"
          />
          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-black focus:outline-none cursor-pointer"
          >
            <option value="all">All Categories</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="kids">Kids</option>
          </select>
          <button
            type="button"
            onClick={fetchList}
            disabled={isLoading}
            className="rounded-md border border-gray-300 bg-white px-3.5 py-2 text-xs font-medium uppercase tracking-wider text-gray-700 hover:border-black hover:text-black disabled:opacity-50 transition-colors cursor-pointer"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Product Table */}
      <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm">
        <div className="hidden md:grid grid-cols-[80px_2.5fr_1fr_1fr_100px] items-center gap-4 px-5 py-3.5 bg-gray-50 border-b border-gray-200 text-xs font-semibold tracking-wider uppercase text-gray-500">
          <span>Image</span>
          <span>Name</span>
          <span>Category</span>
          <span>Price</span>
          <span className="text-right">Action</span>
        </div>

        {isLoading && list.length === 0 ? (
          <div className="divide-y divide-gray-100">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                aria-hidden="true"
                className="flex items-center gap-4 px-5 py-4 animate-pulse"
              >
                <div className="w-12 aspect-[3/4] rounded-md bg-gray-100" />
                <div className="flex-1 h-4 bg-gray-100 rounded" />
                <div className="w-20 h-4 bg-gray-100 rounded hidden md:block" />
                <div className="w-16 h-4 bg-gray-100 rounded" />
              </div>
            ))}
          </div>
        ) : filteredList.length === 0 ? (
          <div className="py-14 px-6 text-center">
            <p className="text-sm font-medium text-gray-800">
              No products match your filter
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Try clearing your search or switching category.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredList.map((item) => {
              const isRemoving = removingId === item._id;
              return (
                <div
                  key={item._id}
                  className="grid grid-cols-[56px_1fr_auto] md:grid-cols-[80px_2.5fr_1fr_1fr_100px] items-center gap-3 md:gap-4 px-4 sm:px-5 py-3.5 text-sm hover:bg-gray-50/70 transition-colors"
                >
                  <div className="w-12 sm:w-14 aspect-[3/4] rounded-md overflow-hidden bg-gray-100">
                    <img
                      className="w-full h-full object-cover object-top"
                      src={optimizeThumbUrl(item.image?.[0])}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="font-medium text-gray-900 truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500 capitalize md:hidden mt-0.5">
                      {item.category} • {currency}
                      {item.price}
                    </p>
                  </div>

                  <span className="hidden md:inline-flex w-fit rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-xs font-medium capitalize text-gray-700">
                    {item.category}
                  </span>

                  <p className="hidden md:block font-semibold text-gray-900">
                    {currency}
                    {item.price}
                  </p>

                  <div className="text-right">
                    <button
                      type="button"
                      disabled={isRemoving}
                      onClick={() => removeProduct(item._id)}
                      className="rounded-md border border-red-200 bg-red-50/60 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-600 hover:text-white hover:border-red-600 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      {isRemoving ? "..." : "Remove"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default List;
