const CLOUDINARY_UPLOAD_SEGMENT = "/image/upload/";
const KNOWN_TRANSFORM_KEYS =
  "(?:a|ac|af|ar|b|bo|c|co|cs|d|dl|dn|dpr|du|e|eo|f|fl|fps|g|h|if|ki|l|o|p|pg|q|r|so|sp|t|u|vc|vs|w|x|y|z)";
const TRANSFORM_SEGMENT_RE = new RegExp(
  `^${KNOWN_TRANSFORM_KEYS}_[^/,]+(?:,${KNOWN_TRANSFORM_KEYS}_[^/,]+)*$`
);
const VERSION_SEGMENT_RE = /^v\d+$/;

const isCloudinaryUploadUrl = (url) =>
  typeof url === "string" &&
  url.includes("res.cloudinary.com") &&
  url.includes(CLOUDINARY_UPLOAD_SEGMENT);

/**
 * Injects Cloudinary delivery optimizations (`f_auto`, `q_auto`, width/crop)
 * into a Cloudinary `/image/upload/` URL without duplicating existing transforms.
 */
export function optimizeCloudinaryUrl(
  url,
  { width, height, crop = "limit", quality = "auto", format = "auto" } = {}
) {
  if (!url || typeof url !== "string") return "";
  if (!isCloudinaryUploadUrl(url)) return url;

  const uploadIdx = url.indexOf(CLOUDINARY_UPLOAD_SEGMENT);
  const prefix = url.slice(0, uploadIdx + CLOUDINARY_UPLOAD_SEGMENT.length);
  const rest = url.slice(uploadIdx + CLOUDINARY_UPLOAD_SEGMENT.length);
  if (!rest) return url;

  const segments = rest.split("/");
  const firstSegment = segments[0];
  const hasExistingTransforms =
    !VERSION_SEGMENT_RE.test(firstSegment) &&
    TRANSFORM_SEGMENT_RE.test(firstSegment);

  const tokens = hasExistingTransforms ? firstSegment.split(",") : [];
  const hasParam = (keyPrefix) => tokens.some((t) => t.startsWith(keyPrefix));

  if (format && !hasParam("f_")) tokens.push(`f_${format}`);
  if (quality && !hasParam("q_")) tokens.push(`q_${quality}`);
  if ((width || height) && crop && !hasParam("c_")) tokens.push(`c_${crop}`);
  if (width && !hasParam("w_")) tokens.push(`w_${width}`);
  if (height && !hasParam("h_")) tokens.push(`h_${height}`);

  if (tokens.length === 0) return url;

  const remaining = hasExistingTransforms ? segments.slice(1) : segments;
  return `${prefix}${tokens.join(",")}/${remaining.join("/")}`;
}

/**
 * Builds a responsive `srcSet` string for a Cloudinary image URL.
 */
export function getCloudinarySrcSet(
  url,
  widths = [300, 500, 800],
  options = {}
) {
  if (!isCloudinaryUploadUrl(url)) return undefined;

  return widths
    .map(
      (width) =>
        `${optimizeCloudinaryUrl(url, { ...options, width })} ${width}w`
    )
    .join(", ");
}
