import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { stemFestAlbums, stemFestPhotos, stemFestPreview } from '@/data/stemfest';

const assetPath = (src: string) => path.join(process.cwd(), 'public', src.replace(/^\//u, ''));

describe('STEM Fest photo archive', () => {
  it('keeps photograph ids and sources unique', () => {
    const ids = stemFestPhotos.map((photo) => photo.id);
    const sources = stemFestPhotos.map((photo) => photo.src);
    expect(new Set(ids).size).toBe(stemFestPhotos.length);
    expect(new Set(sources).size).toBe(stemFestPhotos.length);
  });

  it('assigns every photograph to a chapter with files', () => {
    const albumIds = new Set<string>(stemFestAlbums.map((album) => album.id));
    for (const photo of stemFestPhotos) {
      expect(albumIds.has(photo.album)).toBeTruthy();
      expect(photo.src).toMatch(/^\/stemfestpictures\/.+\.JPG$/u);
    }
    for (const album of stemFestAlbums) {
      expect(album.files.length).toBeGreaterThan(0);
      expect(['red', 'blue', 'yellow', 'ink']).toContain(album.tone);
    }
  });

  it('resolves every photograph to a bundled asset', () => {
    for (const photo of stemFestPhotos) {
      expect(existsSync(assetPath(photo.src))).toBeTruthy();
    }
  });

  it('previews real photographs from every chapter', () => {
    const ids = new Set(stemFestPhotos.map((photo) => photo.id));
    const albums = new Set(stemFestAlbums.map((album) => album.id));
    for (const photo of stemFestPreview) {
      expect(ids.has(photo.id)).toBeTruthy();
    }
    expect(new Set(stemFestPreview.map((photo) => photo.album)).size).toBe(albums.size);
  });
});
