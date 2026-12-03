import { resolve } from '$app/paths';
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

/** Base-path-aware link to a photo page. */
export const photoHref = (id: string) => resolve('/photos/[id]', { id });
