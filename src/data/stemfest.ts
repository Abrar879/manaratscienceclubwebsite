/**
 * STEM Fest 2026 photo archive. The albums mirror the folders exported from the
 * school drive; every frame is served from `public/stemfestpictures`.
 */

const STEM_FEST_ROOT = '/stemfestpictures/drive-download-20261203T073015Z-1-001';

export const stemFestAlbums = [
  {
    id: 'project-displays',
    folder: 'Pic of project displays',
    tone: 'red',
    files: [
      'Copy of PIARU- (53).JPG',
      'Copy of PIARU- (57).JPG',
      'Copy of PIARU- (74).JPG',
      'Copy of PIARU- (86).JPG',
      'Copy of PIARU- (91).JPG',
      'Copy of PIARU- (99).JPG',
      'Copy of PIARU- (127).JPG',
      'Copy of PIARU- (152).JPG',
      'Copy of IMG_9346.JPG',
    ],
  },
  {
    id: 'esports',
    folder: 'Pic of esports',
    tone: 'blue',
    files: ['Copy of 3H5A3683.JPG', 'Copy of 3H5A3688.JPG', 'Copy of 3H5A3691.JPG'],
  },
  {
    id: 'committee',
    folder: 'Pic of the committee together on stage',
    tone: 'yellow',
    files: [
      'Copy of IMG_0805.JPG',
      'Copy of IMG_0806.JPG',
      'Copy of IMG_0807.JPG',
      'Copy of IMG_0808.JPG',
      'Copy of IMG_0809.JPG',
      'Copy of IMG_0810.JPG',
      'Copy of IMG_0811.JPG',
      'Copy of IMG_0812.JPG',
    ],
  },
  {
    id: 'field',
    folder: 'Random field shots',
    tone: 'ink',
    files: [
      'Copy of 3H5A3586.JPG',
      'Copy of 3H5A3596.JPG',
      'Copy of 3H5A3600.JPG',
      'Copy of 3H5A3680.JPG',
    ],
  },
] as const;

type StemFestAlbum = (typeof stemFestAlbums)[number];

export type StemFestAlbumId = StemFestAlbum['id'];

export type StemFestPhoto = {
  id: string;
  src: string;
  album: StemFestAlbumId;
};

/**
 * Every photograph in the archive, flattened into one ordered list so the
 * gallery can filter it without walking the album folders again.
 */
export const stemFestPhotos: StemFestPhoto[] = stemFestAlbums.flatMap((album) =>
  album.files.map((file, index) => ({
    id: `${album.id}-${index + 1}`,
    src: `${STEM_FEST_ROOT}/${album.folder}/${file}`,
    album: album.id,
  })),
);

/** Six frames that mix every chapter for the landing band preview. */
const PREVIEW_IDS = [
  'project-displays-5',
  'esports-3',
  'committee-3',
  'field-1',
  'committee-6',
  'project-displays-8',
] as const;

/**
 * The frames the landing band shows before sending readers to the full gallery.
 */
export const stemFestPreview: StemFestPhoto[] = PREVIEW_IDS.flatMap((id) => {
  const photo = stemFestPhotos.find((entry) => entry.id === id);
  return photo ? [photo] : [];
});
