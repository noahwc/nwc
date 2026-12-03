import { error } from '@sveltejs/kit';
import { getAlbums } from '#lib/albums.ts';
import { photoHref } from '#lib/content.ts';
import type { AlbumThumb } from '#lib/types.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const album = (await getAlbums()).find((a) => a.slug === params.slug);
	if (!album) throw error(404, 'Album not found');

	const items: AlbumThumb[] = album.images.map((e) => ({
		url: e.url,
		alt: e.title,
		href: photoHref(e.id)
	}));

	return { title: album.title, description: album.description, items };
};
