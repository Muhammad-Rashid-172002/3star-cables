import { photos, type Photo, type PhotoKey } from "@/data/images";

const selfHost = process.env.NEXT_PUBLIC_SELF_HOST_IMAGES === "true";

export function photoSrc(photo: Photo) {
  return selfHost ? `/images/${photo.file.replace(/\.jpg$/, ".webp")}` : `https://images.unsplash.com/${photo.id}`;
}

export function getPhoto(key: PhotoKey) {
  const photo = photos[key];
  return { ...photo, src: photoSrc(photo) };
}
