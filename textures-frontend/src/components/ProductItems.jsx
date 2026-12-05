import React, { useContext, useEffect, useRef, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";
import { getCloudinarySrcSet, optimizeCloudinaryUrl } from "../utils/cloudinary";

const DEFAULT_SIZES =
  "(min-width: 1024px) 20vw, (min-width: 768px) 25vw, (min-width: 640px) 33vw, 50vw";

const ProductItems = ({
  id,
  name,
  image,
  price,
  priority = false,
  sizes = DEFAULT_SIZES,
}) => {
  const { currency } = useContext(ShopContext);
  const rawSrc = Array.isArray(image) ? image[0] : image;
  const optimizedSrc = optimizeCloudinaryUrl(rawSrc, { width: 500 });
  const srcSet = getCloudinarySrcSet(rawSrc, [300, 500, 800]);

  const imgRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [optimizedSrc]);

  return (
    <Link className="group block text-gray-700 cursor-pointer" to={`/product/${id}`}>
      <div
        className={`relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gray-100 ${
          isLoaded ? "" : "animate-pulse"
        }`}
      >
        {optimizedSrc && (
          <img
            ref={imgRef}
            className={`w-full h-full object-cover object-top group-hover:scale-105 transition-all duration-500 ease-out ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
            src={optimizedSrc}
            srcSet={srcSet}
            sizes={srcSet ? sizes : undefined}
            alt={name || "Product image"}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            onLoad={() => setIsLoaded(true)}
            onError={() => setIsLoaded(true)}
          />
        )}
      </div>
      <p className="pt-3 pb-1 text-sm text-gray-700 group-hover:text-black transition-colors line-clamp-1">
        {name}
      </p>
      <p className="text-sm font-semibold text-gray-900">
        {currency}
        {price}
      </p>
    </Link>
  );
};

export default ProductItems;
