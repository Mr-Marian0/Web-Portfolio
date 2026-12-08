/*
  Web-sized images.
  tools/optimize-images.py writes WebP copies of every PNG/JPG into image/web/:
    image/art/posters/maki.png -> image/web/art/posters/maki.png.webp     ("full")
                               -> image/web/art/posters/maki.png.sm.webp  ("sm")
  The data files keep pointing at the originals; components ask for the size
  they need through webImage(). SVGs and other files pass through unchanged.

  If a copy is missing (new art, script not run yet) the image errors and
  setupImageFallback() swaps in the original, so nothing shows up broken.
*/
const RASTER = /\.(png|jpe?g)$/i;
const WEB = "image/web/";

export function webImage(src, size = "full") {
  if (!src || !src.startsWith("image/") || src.startsWith(WEB) || !RASTER.test(src)) return src;
  return `${WEB}${src.slice("image/".length)}${size === "sm" ? ".sm.webp" : ".webp"}`;
}

// the original file behind a web copy, or null if src is not a web copy
export function originalImage(src) {
  if (!src || !src.startsWith(WEB)) return null;
  return `image/${src.slice(WEB.length).replace(/(\.sm)?\.webp$/, "")}`;
}

export function setupImageFallback() {
  document.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (!(img instanceof HTMLImageElement)) return;
      const orig = originalImage(img.getAttribute("src"));
      if (orig) img.src = orig;
    },
    true // error events don't bubble, so listen while they travel down
  );
}
