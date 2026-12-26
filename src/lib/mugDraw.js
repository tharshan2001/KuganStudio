// Draws a photo onto a mug picture. Used by the store preview and the admin form.

export const DEFAULT_AREA = { x: 33, y: 32, w: 28, h: 42, bend: 2.5 };

export const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });

// The print area in pixels, how big the photo is drawn, and how much spills past
export function fitMug(mug, area, photo, zoom = 1) {
  const box = { x: (area.x / 100) * mug.width, y: (area.y / 100) * mug.height, w: (area.w / 100) * mug.width, h: (area.h / 100) * mug.height };
  const scale = Math.max(box.w / photo.width, box.h / photo.height) * zoom;
  const width = photo.width * scale;
  const height = photo.height * scale;
  return { box, width, height, spareX: (width - box.w) / 2, spareY: (height - box.h) / 2 };
}

export function drawMug(canvas, { mug, area, photo, zoom = 1, offset = { x: 0, y: 0 } }) {
  canvas.width = mug.width;
  canvas.height = mug.height;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(mug, 0, 0);
  if (!photo) return;

  const { box, width, height, spareX, spareY } = fitMug(mug, area, photo, zoom);
  // The photo cut to the print area, before it is curved
  const flat = document.createElement("canvas");
  flat.width = Math.max(1, Math.round(box.w));
  flat.height = Math.max(1, Math.round(box.h));
  flat.getContext("2d").drawImage(photo, -spareX + offset.x * spareX, -spareY + offset.y * spareY, width, height);

  // Thin upright strips, each dropped a little more towards the middle, wrap it round
  const drop = (area.bend / 100) * mug.height;
  const step = 2;
  for (let left = 0; left < flat.width; left += step) {
    const t = ((left + step / 2) / flat.width) * 2 - 1;
    const slice = Math.min(step, flat.width - left);
    ctx.drawImage(flat, left, 0, slice, flat.height, box.x + left, box.y + drop * (1 - t * t), slice + 0.5, flat.height);
  }

  // Shade the two sides so the print looks round
  const shade = ctx.createLinearGradient(box.x, 0, box.x + box.w, 0);
  shade.addColorStop(0, "rgba(0,0,0,0.28)");
  shade.addColorStop(0.22, "rgba(0,0,0,0)");
  shade.addColorStop(0.45, "rgba(255,255,255,0.1)");
  shade.addColorStop(0.75, "rgba(0,0,0,0)");
  shade.addColorStop(1, "rgba(0,0,0,0.3)");
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.moveTo(box.x, box.y);
  ctx.quadraticCurveTo(box.x + box.w / 2, box.y + drop * 2, box.x + box.w, box.y);
  ctx.lineTo(box.x + box.w, box.y + box.h);
  ctx.quadraticCurveTo(box.x + box.w / 2, box.y + box.h + drop * 2, box.x, box.y + box.h);
  ctx.fill();
}
