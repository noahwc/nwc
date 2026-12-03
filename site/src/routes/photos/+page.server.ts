import { photoHref } from '#lib/content.ts';
import { getPhotos } from '#lib/photos.ts';
import type { AlbumThumb } from '#lib/types.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const photos = await getPhotos();
	const items: AlbumThumb[] = photos.map((p) => ({
		url: p.url,
		alt: p.title,
		href: photoHref(p.id)
	}));
	return { items };
};
