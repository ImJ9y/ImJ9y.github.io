import { getCollection } from 'astro:content';
import type { ImageMetadata } from 'astro';

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}

export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// Every image under src/photos/<album>/ is picked up automatically. Photos are only
// loaded for albums that are shown, so hidden (draft) albums are never published.
const photoFiles = import.meta.glob<ImageMetadata>('/src/photos/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}', {
  import: 'default',
});

export type Photo = { file: string; image: ImageMetadata };

export async function getAlbumPhotos(album: string): Promise<Photo[]> {
  const prefix = `/src/photos/${album}/`;
  const photos = await Promise.all(
    Object.entries(photoFiles)
      .filter(([path]) => path.startsWith(prefix))
      .map(async ([path, load]) => ({ file: path.slice(prefix.length), image: await load() })),
  );
  return photos.sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));
}

export async function getAlbums() {
  const albums = await getCollection('albums', ({ data }) => !data.draft);
  const withPhotos = await Promise.all(
    albums.map(async (album) => {
      const photos = await getAlbumPhotos(album.id);
      const cover = photos.find((p) => p.file === album.data.cover) ?? photos[0];
      return { ...album, photos, cover };
    }),
  );
  return withPhotos
    .filter((album) => album.photos.length > 0)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
