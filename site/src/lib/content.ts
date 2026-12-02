import { stem } from './path-utils';
import type { Image } from './types';

/** All source photos, processed by enhanced-img at four widths. Browser-safe. */
export const photoAssets = import.meta.glob<Image>('/src/content/photos/*.jpg', {
	query: { enhanced: true, w: '1400;1000;700;400' },
	import: 'default',
	eager: true
});

export const albumSources = import.meta.glob('/src/content/albums/*.yml', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

export const blogSources = import.meta.glob('/src/content/blog/*.md');

export const photoIds = Object.keys(photoAssets).map((path) => stem(path));
export const albumSlugs = Object.keys(albumSources).map((path) => stem(path));
export const blogSlugs = Object.keys(blogSources).map((path) => stem(path));
