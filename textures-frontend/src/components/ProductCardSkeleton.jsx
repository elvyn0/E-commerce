import React from "react";

/**
 * Placeholder skeleton card rendered while product data is loading.
 */
const ProductCardSkeleton = () => (
  <div aria-hidden="true">
    <div className="aspect-[3/4] w-full rounded-lg bg-gray-100 animate-pulse" />
    <div className="mt-3 h-4 w-3/4 bg-gray-100 animate-pulse rounded" />
    <div className="mt-2 h-4 w-1/3 bg-gray-100 animate-pulse rounded" />
  </div>
);

export default ProductCardSkeleton;
