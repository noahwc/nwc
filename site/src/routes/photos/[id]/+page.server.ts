import { error } from '@sveltejs/kit';
import { getAlbums } from '#lib/albums.ts';
import { getPhotos } from '#lib/photos.ts';
import type { PageServerLoad } from './$types';
import { readableDateTransform } from '#lib/utils.ts';

export const load: PageServerLoad = async ({ params }) => {
	const photo = (await getPhotos()).find((p) => p.id === params.id);
	if (!photo) throw error(404, 'Photo not found');

	const albums = (await getAlbums())
		.filter((a) => a.images.some((e) => e.id === photo.id))
		.map((a) => ({ slug: a.slug, title: a.title }));

	return { photo, albums, dateLabel: readableDateTransform(photo.date) };
};
