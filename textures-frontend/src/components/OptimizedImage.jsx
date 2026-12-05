import React, { useEffect, useRef, useState } from "react";
import { getCloudinarySrcSet, optimizeCloudinaryUrl } from "../utils/cloudinary";

/**
 * Renders local or Cloudinary images with responsive optimization,
 * async decoding, and a smooth skeleton-to-image fade-in.
 */
const OptimizedImage = ({
  src,
  alt = "",
  width = 900,
  srcSetWidths = [480, 800, 1200],
  sizes,
  priority = false,
  containerClassName = "",
  className = "",
}) => {
  const optimizedSrc = optimizeCloudinaryUrl(src, { width });
  const srcSet = getCloudinarySrcSet(src, srcSetWidths);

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
    <div
      className={`relative overflow-hidden bg-gray-100 ${
        isLoaded ? "" : "animate-pulse"
      } ${containerClassName}`}
    >
      {optimizedSrc && (
        <img
          ref={imgRef}
          src={optimizedSrc}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          onLoad={() => setIsLoaded(true)}
          onError={() => setIsLoaded(true)}
          className={`transition-all duration-500 ease-out ${
            isLoaded ? "opacity-100" : "opacity-0"
          } ${className}`}
        />
      )}
    </div>
  );
};

export default OptimizedImage;

