import React, { useContext, useMemo } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItems from "./ProductItems";
import ProductCardSkeleton from "./ProductCardSkeleton";
import RevealCard from "./RevealCard";

function LatestCollection() {
  const { products, isProductsLoading } = useContext(ShopContext);
  const latestProducts = useMemo(() => products.slice(0, 10), [products]);

  return (
    <section id="latest-collection" className="scroll-mt-6 py-4">
      <div className="text-center pb-8">
        <div className="text-2xl sm:text-3xl">
          <Title text1={"LATEST"} text2={"COLLECTION"} />
        </div>
        <p className="w-11/12 sm:w-3/4 lg:w-1/2 m-auto text-xs sm:text-sm md:text-base text-gray-500 leading-relaxed">
          Discover fresh seasonal silhouettes crafted with breathable fabrics and timeless tailoring.
        </p>
      </div>

      {/* Rendering Products */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 gap-y-8">
        {isProductsLoading && latestProducts.length === 0
          ? Array.from({ length: 10 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))
          : latestProducts.map((item, index) => (
              <RevealCard
                key={item._id || index}
                immediate={index < 2}
                delayMs={(index % 5) * 50}
              >
                <ProductItems
                  id={item._id}
                  image={item.image}
                  name={item.name}
                  price={item.price}
                  priority={index < 5}
                />
              </RevealCard>
            ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/collection"
          className="inline-flex items-center gap-2 rounded-md border border-gray-300 px-6 py-2.5 text-xs font-medium tracking-widest text-gray-800 uppercase hover:border-black hover:bg-black hover:text-white transition-all duration-300"
        >
          <span>View All Collection</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

export default LatestCollection;
