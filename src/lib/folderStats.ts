// Share of images, videos and other entries in a folder, as whole percents.
import type { FsEntry } from './types';
import { isImage, isVideo } from './format';

export interface FolderStats {
  images: number;
  videos: number;
  other: number;
}

/**
 * Percent of entries that are images, videos, and everything else.
 * Each entry is classified by its name only (no MIME type is available here).
 * Directories count as "other", because they are entries in the folder too.
 * The three values are rounded, then any rounding remainder goes to the largest group,
 * so they always sum to exactly 100. Empty input returns all 0.
 */
export function folderStats(entries: FsEntry[]): FolderStats {
  const total = entries.length;
  if (total === 0) return { images: 0, videos: 0, other: 0 };

  let images = 0;
  let videos = 0;
  for (const entry of entries) {
    if (entry.kind === 'directory') continue;
    if (isImage(entry.name, '')) images++;
    else if (isVideo(entry.name, '')) videos++;
  }
  const other = total - images - videos;

  const result = {
    images: Math.round((images * 100) / total),
    videos: Math.round((videos * 100) / total),
    other: Math.round((other * 100) / total),
  };

  // Give any rounding remainder to the largest group.
  const remainder = 100 - (result.images + result.videos + result.other);
  if (remainder !== 0) {
    const largest = (['images', 'videos', 'other'] as const).reduce((a, b) =>
      ({ images, videos, other })[b] > ({ images, videos, other })[a] ? b : a,
    );
    result[largest] += remainder;
  }
  return result;
}
