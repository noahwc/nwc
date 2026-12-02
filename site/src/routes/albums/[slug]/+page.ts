import type { PageLoad } from './$types';
import { error } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { albumSlugs } from '#lib/content.ts';
import type { Album, AlbumThumb } from '#lib/types.ts';

export const entries = () => albumSlugs.map((slug) => ({ slug }));

export const load: PageLoad = async ({ params, fetch }) => {
	const response = await fetch(resolve('/api/[postType]', { postType: 'albums' }));
	const albums: Album[] = await response.json();
	const album = albums.find((a) => a.slug === params.slug);
	if (!album) throw error(404, 'Album not found');

	const items: AlbumThumb[] = album.images.map((e) => ({
		url: e.url,
		alt: e.title,
		href: resolve('/photos/[id]', { id: e.id })
	}));

	return { title: album.title, description: album.description, items };
};
