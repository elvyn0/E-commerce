import React, { useContext, useMemo } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItems from "./ProductItems";
import ProductCardSkeleton from "./ProductCardSkeleton";
import RevealCard from "./RevealCard";

function Bestseller() {
  const { products, isProductsLoading } = useContext(ShopContext);
  const bestseller = useMemo(
    () => products.filter((item) => item.bestseller).slice(0, 5),
    [products]
  );

  return (
    <section id="bestsellers" className="scroll-mt-6 py-4">
      <div className="text-center pb-8">
        <div className="text-2xl sm:text-3xl">
          <Title text1={"BEST"} text2={"SELLERS"} />
        </div>
        <p className="w-11/12 sm:w-3/4 lg:w-1/2 m-auto text-xs sm:text-sm md:text-base text-gray-500 leading-relaxed">
          Customer-loved essentials, consistently rated for comfort, fit, and everyday versatility.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 gap-y-8">
        {isProductsLoading && bestseller.length === 0
          ? Array.from({ length: 5 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))
          : bestseller.map((item, index) => (
              <RevealCard
                key={item._id || index}
                delayMs={(index % 5) * 50}
              >
                <ProductItems
                  id={item._id}
                  image={item.image}
                  name={item.name}
                  price={item.price}
                />
              </RevealCard>
            ))}
      </div>
    </section>
  );
}

export default Bestseller;
