// Finds the see-through window in the middle of a frame cut-out.
// Returns { x, y, width, height }, or null if the middle of the image is solid.
export function findOpening(image) {
  const { width, height } = image;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(image, 0, 0);
  const { data } = ctx.getImageData(0, 0, width, height);

  const seen = new Uint8Array(width * height);
  const stack = [];
  const visit = (i) => {
    if (seen[i] || data[i * 4 + 3] > 16) return;
    seen[i] = 1;
    stack.push(i);
  };
  visit(Math.floor(height / 2) * width + Math.floor(width / 2));

  let left = width, right = -1, top = height, bottom = -1;
  while (stack.length) {
    const i = stack.pop();
    const x = i % width;
    const y = (i - x) / width;
    left = Math.min(left, x);
    right = Math.max(right, x);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y);
    if (x > 0) visit(i - 1);
    if (x < width - 1) visit(i + 1);
    if (y > 0) visit(i - width);
    if (y < height - 1) visit(i + width);
  }

  // Reaching an edge means this is background, not a window inside a frame
  if (right < 0 || left === 0 || top === 0 || right === width - 1 || bottom === height - 1) return null;
  return { x: left, y: top, width: right - left + 1, height: bottom - top + 1 };
}
