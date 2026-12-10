import { describe, expect, it } from 'vitest';
import { folderStats } from './folderStats';
import type { FsEntry } from './types';

const file = (name: string): FsEntry => ({
  kind: 'file',
  name,
  path: name,
  getFile: async () => new File([], name),
});

describe('folderStats', () => {
  it('returns all 0 for empty input', () => {
    expect(folderStats([])).toEqual({ images: 0, videos: 0, other: 0 });
  });

  it('gives 100 for an all-images folder', () => {
    expect(folderStats([file('a.png'), file('b.JPG')])).toEqual({
      images: 100,
      videos: 0,
      other: 0,
    });
  });

  it('gives 100 for an all-videos folder', () => {
    expect(folderStats([file('a.mp4'), file('b.MOV')])).toEqual({
      images: 0,
      videos: 100,
      other: 0,
    });
  });

  it('counts directories as other', () => {
    const dir: FsEntry = { kind: 'directory', name: 'd', path: 'd', getChildren: async () => [] };
    expect(folderStats([file('a.png'), dir])).toEqual({ images: 50, videos: 0, other: 50 });
  });

  it('splits a mixed folder into percents that sum to 100', () => {
    // 4 files: 2 images, 1 video, 1 other -> 50 / 25 / 25
    const stats = folderStats([file('a.png'), file('b.jpg'), file('c.mp4'), file('d.txt')]);
    expect(stats).toEqual({ images: 50, videos: 25, other: 25 });
    expect(stats.images + stats.videos + stats.other).toBe(100);
  });
});
