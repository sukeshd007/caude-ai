// Uses an unsigned upload preset so uploads can happen straight from the
// browser without exposing your API secret. Create the preset in
// Cloudinary Console → Settings → Upload → Upload presets → set to "Unsigned".
const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export interface UploadedAsset {
  url: string;
  publicId: string;
  resourceType: string;
  bytes: number;
  originalFilename: string;
}

export async function uploadToCloudinary(file: File): Promise<UploadedAsset> {
  const endpoint = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`;
  const form = new FormData();
  form.append("file", file);
  form.append("upload_preset", UPLOAD_PRESET);

  const res = await fetch(endpoint, { method: "POST", body: form });
  if (!res.ok) {
    throw new Error(`Cloudinary upload failed: ${res.status}`);
  }
  const data = await res.json();
  return {
    url: data.secure_url,
    publicId: data.public_id,
    resourceType: data.resource_type,
    bytes: data.bytes,
    originalFilename: data.original_filename,
  };
}
