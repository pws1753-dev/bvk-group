/**
 * Links that point at an actual file (brochure, datasheet, leaflet, certificate…)
 * rather than another page. These are the links GatedDownload intercepts —
 * everything else (mailto:, tel:, internal pages, #anchors) passes through untouched.
 */
const DOWNLOAD_EXTENSION_RE = /\.(pdf|docx?|xlsx?|pptx?|csv|zip|rar|7z)(?:[?#].*)?$/i;

export function isDownloadable(href?: string | null): boolean {
  if (!href) return false;
  if (href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) return false;
  return DOWNLOAD_EXTENSION_RE.test(href);
}
