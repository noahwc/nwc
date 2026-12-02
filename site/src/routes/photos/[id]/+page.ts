import type { PageLoad } from './$types';
import { error } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { photoIds } from '#lib/content.ts';
import type { Album, Photo } from '#lib/types.ts';
import { readableDateTransform } from '#lib/utils/utils.ts';

export const entries = () => photoIds.map((id) => ({ id }));

export const load: PageLoad = async ({ params, fetch }) => {
	const id = params.id;
	const photoRes = await fetch(resolve('/api/[postType]', { postType: 'photos' }));
	const photos: Photo[] = await photoRes.json();
	const photo = photos.find((p) => p.id === id);
	if (!photo) throw error(404, 'Photo not found');

	const albumRes = await fetch(resolve('/api/[postType]', { postType: 'albums' }));
	const albums: Album[] = await albumRes.json();
	const inAlbums = albums
		.filter((a) => a.images.some((e) => e.id === id))
		.map((a) => ({ slug: a.slug, title: a.title }));

	return { photo, albums: inAlbums, dateLabel: readableDateTransform(photo.date || '') };
};
