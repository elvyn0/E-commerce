import React, { useContext, useMemo } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItems from "./ProductItems";
import ProductCardSkeleton from "./ProductCardSkeleton";

function LatestCollection() {
  const { products, isProductsLoading } = useContext(ShopContext);
  const latestProducts = useMemo(() => products.slice(0, 10), [products]);

  return (
    <div className="my-10">
      <div className="text-center py-8 text-3xl">
        <Title text1={"LATEST"} text2={"COLLECTION"} />
        <p className="w-3/4 m-auto text-xs sm: md:text-base text-gray-600">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the.
        </p>
      </div>

      {/* Rendering Products */}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {isProductsLoading && latestProducts.length === 0
          ? Array.from({ length: 10 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))
          : latestProducts.map((item, index) => (
              <ProductItems
                key={item._id || index}
                id={item._id}
                image={item.image}
                name={item.name}
                price={item.price}
                priority={index < 5}
              />
            ))}
      </div>
    </div>
  );
}

export default LatestCollection;
