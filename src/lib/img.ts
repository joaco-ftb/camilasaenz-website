import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/img/*.{jpg,jpeg,png,webp}', { eager: true });
/** Busca una imagen de src/assets/img por nombre (sin extensión). */
export function img(name: string): ImageMetadata {
  const key = Object.keys(files).find((k) => k.split('/').pop()!.replace(/\.[^.]+$/, '') === name);
  if (!key) throw new Error(`Imagen no encontrada: ${name}`);
  return files[key].default;
}
