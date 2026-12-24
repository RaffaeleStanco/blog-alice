import { imageBuilder } from './sanity.js';

// Attributi di un <img> per una foto di Sanity: indirizzi nelle varie larghezze,
// dimensioni dichiarate (così la pagina non "salta") e punto da tenere visibile.
export function imageAttributes(image, width, widths) {
  const base = imageBuilder(image).url();
  const size = croppedSize(base);
  const height = Math.round((width / size.width) * size.height);
  const ratio = width / height;

  const url = (w) => {
    const result = new URL(base);
    result.searchParams.set('w', w);
    result.searchParams.set('h', Math.round(w / ratio));
    // "min" non ingrandisce oltre l'originale
    result.searchParams.set('fit', 'min');
    // WebP o AVIF se il browser li supporta
    result.searchParams.set('auto', 'format');
    return result.href;
  };

  return {
    src: url(width),
    srcset: widths.map((w) => `${url(w)} ${w}w`).join(', '),
    width,
    height,
    style: objectPosition(image),
  };
}

// Dimensioni dopo il ritaglio: dal parametro "rect", altrimenti dal nome del file
function croppedSize(address) {
  const url = new URL(address);
  const rect = url.searchParams.get('rect')?.split(',').map(Number);
  if (rect) return { width: rect[2], height: rect[3] };
  const [, width, height] = url.pathname.match(/-(\d+)x(\d+)\.\w+$/);
  return { width: Number(width), height: Number(height) };
}

// Traduce l'hotspot (riferito alla foto intera) nel CSS della foto ritagliata
function objectPosition({ hotspot, crop }) {
  if (!hotspot) return undefined;
  const percent = (value = 0.5, start = 0, end = 0) => {
    const size = 1 - start - end;
    const inside = size > 0 ? (value - start) / size : value;
    return `${Math.round(Math.min(1, Math.max(0, inside)) * 100000) / 1000}%`;
  };
  return `object-position:${percent(hotspot.x, crop?.left, crop?.right)} ${percent(hotspot.y, crop?.top, crop?.bottom)}`;
}

// Foto ritagliata per le anteprime sui social (1200×630), centrata sull'hotspot.
// In JPEG perché non tutti i social leggono WebP e AVIF.
export function socialImageUrl(image) {
  return imageBuilder(image).width(1200).height(630).fit('crop').format('jpg').quality(80).url();
}
