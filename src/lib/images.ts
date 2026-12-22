/**
 * `sizes` for a photo shown with `object-fit: cover` in a frame of another
 * shape. A photo wider than its frame is scaled up to fill the height, so it is
 * drawn wider than the frame: without this correction the browser downloads a
 * rendition that is too small, and the photo looks blurry.
 *
 * `coverSizes("(min-width: 40rem) 20rem, 90vw", 2, 1)`
 * → `(min-width: 40rem) calc(20rem * 2), calc(90vw * 2)`
 */
export function coverSizes(
  sizes: string,
  imageRatio: number,
  frameRatio: number,
): string {
  const factor = Math.round((imageRatio / frameRatio) * 100) / 100;
  if (factor <= 1) return sizes;
  return sizes
    .split(",")
    .map((entry) => entry.trim().replace(/\S+$/, `calc($& * ${factor})`))
    .join(", ");
}
