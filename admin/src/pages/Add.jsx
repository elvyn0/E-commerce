import React, { useEffect, useMemo, useState } from "react";
import { assets } from "../assets/assets";
import axios from "axios";
import backendUrl from "../api/backendUrl";
import { toast } from "react-toastify";

const AVAILABLE_SIZES = ["S", "M", "L", "XL", "XXL"];

const inputClassName =
  "w-full rounded-md border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-black focus:outline-none transition-colors";

function ImageUploadSlot({ id, file, onSelect, onClear }) {
  const previewUrl = useMemo(
    () => (file ? URL.createObjectURL(file) : null),
    [file]
  );

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className="group block w-20 h-24 sm:w-24 sm:h-28 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 overflow-hidden cursor-pointer hover:border-black transition-colors"
      >
        <img
          className={`w-full h-full ${
            previewUrl ? "object-cover" : "object-contain p-3 opacity-80 group-hover:opacity-100"
          }`}
          src={previewUrl || assets.upload_area}
          alt={file ? file.name : `Upload ${id}`}
        />
        <input
          onChange={(e) => onSelect(e.target.files?.[0] || false)}
          type="file"
          accept="image/*"
          id={id}
          hidden
        />
      </label>
      {file && (
        <button
          type="button"
          aria-label={`Remove ${id}`}
          onClick={onClear}
          className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-black text-white text-xs flex items-center justify-center shadow hover:bg-red-600 transition-colors cursor-pointer"
        >
          ×
        </button>
      )}
    </div>
  );
}

const Add = ({ token }) => {
  const [images, setImages] = useState([false, false, false, false]);
  const [isUploading, setIsUploading] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [price, setPrice] = useState("");
  const [sizes, setSizes] = useState([]);
  const [bestseller, setBestseller] = useState(false);

  const setImageAt = (index, file) => {
    setImages((prev) => prev.map((item, i) => (i === index ? file : item)));
  };

  const toggleSize = (size) => {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((item) => item !== size) : [...prev, size]
    );
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!images.some(Boolean)) {
      toast.error("Please upload at least one product image.");
      return;
    }

    if (sizes.length === 0) {
      toast.error("Please select at least one available size.");
      return;
    }

    try {
      setIsUploading(true);
      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("bestseller", bestseller);
      formData.append("sizes", JSON.stringify(sizes));

      images.forEach((file, idx) => {
        if (file) formData.append(`image${idx + 1}`, file);
      });

      const response = await axios.post(
        backendUrl + "/api/product/add",
        formData,
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        setName("");
        setDescription("");
        setPrice("");
        setSizes([]);
        setBestseller(false);
        setImages([false, false, false, false]);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">
          Add Product
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-gray-500">
          Upload product photos, pricing, categories, and available sizes.
        </p>
      </div>

      <form
        onSubmit={submitHandler}
        className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 shadow-sm flex flex-col gap-6"
      >
        {/* Image Upload Slots */}
        <div>
          <p className="text-xs font-semibold tracking-wider text-gray-700 uppercase mb-3">
            Product Images
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            {images.map((file, index) => (
              <ImageUploadSlot
                key={index}
                id={`image${index + 1}`}
                file={file}
                onSelect={(selected) => setImageAt(index, selected)}
                onClear={() => setImageAt(index, false)}
              />
            ))}
          </div>
        </div>

        {/* Product Name */}
        <div>
          <label
            htmlFor="product-name"
            className="block text-xs font-semibold tracking-wider text-gray-700 uppercase mb-2"
          >
            Product Name
          </label>
          <input
            id="product-name"
            onChange={(e) => setName(e.target.value)}
            value={name}
            className={inputClassName}
            required
            type="text"
            placeholder="e.g. Classic Cotton Crewneck Tee"
          />
        </div>

        {/* Product Description */}
        <div>
          <label
            htmlFor="product-description"
            className="block text-xs font-semibold tracking-wider text-gray-700 uppercase mb-2"
          >
            Product Description
          </label>
          <textarea
            id="product-description"
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            rows={3}
            className={inputClassName}
            placeholder="Describe fabric, fit, and key details..."
            required
          />
        </div>

        {/* Category, Subcategory, Price */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="product-category"
              className="block text-xs font-semibold tracking-wider text-gray-700 uppercase mb-2"
            >
              Category
            </label>
            <select
              id="product-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={`${inputClassName} cursor-pointer`}
            >
              <option value="men">Men</option>
              <option value="women">Women</option>
              <option value="kids">Kids</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="product-subcategory"
              className="block text-xs font-semibold tracking-wider text-gray-700 uppercase mb-2"
            >
              Type
            </label>
            <select
              id="product-subcategory"
              value={subCategory}
              onChange={(e) => setSubCategory(e.target.value)}
              className={`${inputClassName} cursor-pointer`}
            >
              <option value="Topwear">Topwear</option>
              <option value="Bottomwear">Bottomwear</option>
              <option value="winterwear">Winterwear</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="product-price"
              className="block text-xs font-semibold tracking-wider text-gray-700 uppercase mb-2"
            >
              Price
            </label>
            <input
              id="product-price"
              onChange={(e) => setPrice(e.target.value)}
              value={price}
              className={inputClassName}
              type="number"
              min={1}
              placeholder="499"
              required
            />
          </div>
        </div>

        {/* Sizes */}
        <div>
          <p className="text-xs font-semibold tracking-wider text-gray-700 uppercase mb-2.5">
            Available Sizes
          </p>
          <div className="flex flex-wrap gap-2.5">
            {AVAILABLE_SIZES.map((size) => {
              const selected = sizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggleSize(size)}
                  className={`min-w-11 px-3.5 py-2 rounded-md border text-xs font-semibold transition-all cursor-pointer ${
                    selected
                      ? "bg-black text-white border-black shadow-sm"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-400"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bestseller Checkbox */}
        <label
          htmlFor="bestseller"
          className="inline-flex items-center gap-2.5 cursor-pointer select-none w-fit text-sm text-gray-700"
        >
          <input
            onChange={() => setBestseller((prev) => !prev)}
            checked={bestseller}
            id="bestseller"
            type="checkbox"
            className="w-4 h-4 accent-black rounded cursor-pointer"
          />
          <span>Mark as bestseller</span>
        </label>

        <div className="pt-2 border-t border-gray-100">
          <button
            className="w-full sm:w-auto px-8 py-3 rounded-md bg-black text-white text-xs font-medium tracking-widest uppercase hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            type="submit"
            disabled={isUploading}
          >
            {isUploading ? "Uploading..." : "Add Product"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Add;
