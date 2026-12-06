import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDateId(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function extractDriveFileId(url: string): string | undefined {
  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) return fileMatch[1];
  const folderMatch = url.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (folderMatch) return folderMatch[1];
  const openMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (openMatch) return openMatch[1];
  return undefined;
}

export function buildDriveEmbedUrl(url: string, type: string): string | undefined {
  const id = extractDriveFileId(url);
  if (!id) return undefined;
  if (type === "folder" || url.includes("/folders/")) {
    return `https://drive.google.com/embeddedfolderview?id=${id}#list`;
  }
  return `https://drive.google.com/file/d/${id}/preview`;
}
