import "server-only";
import { put } from "@vercel/blob";

const MAX_BYTES = 4 * 1024 * 1024;
const ALLOWED = ["image/png", "image/jpeg", "image/webp", "image/gif", "image/svg+xml", "image/avif"];

export const uploadsEnabled = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

/**
 * Returns the URL to store for an image field: an uploaded file wins over the
 * typed URL. Files go to Vercel Blob (public). Laravel later: Storage::disk('public').
 */
export async function resolveImage(form: FormData, field: string): Promise<string> {
  const typed = String(form.get(field) ?? "").trim();
  const file = form.get(`${field}File`);
  if (!(file instanceof File) || file.size === 0) return typed;
  if (!uploadsEnabled()) throw new Error("Uploads are not set up yet. Paste an image link instead.");
  if (file.size > MAX_BYTES) throw new Error("Image is larger than 4 MB.");
  if (!ALLOWED.includes(file.type)) throw new Error("Use a PNG, JPG, WebP, GIF, AVIF or SVG image.");
  const safeName = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
  const blob = await put(`uploads/${Date.now()}-${safeName}`, file, { access: "public" });
  return blob.url;
}
