import type { PageLoad } from './$types';
import { resolve } from '$app/paths';
import type { AlbumThumb, Photo } from '#lib/types.ts';

export const load: PageLoad = async ({ fetch }) => {
	const response = await fetch(resolve('/api/[postType]', { postType: 'photos' }));
	const photos: Photo[] = await response.json();
	const items: AlbumThumb[] = photos.map((p) => ({
		url: p.url,
		alt: p.title,
		href: resolve('/photos/[id]', { id: p.id })
	}));
	return { items };
};
