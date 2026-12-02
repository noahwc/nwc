import type { PageLoad } from './$types';
import type { Album } from '#lib/albums.ts';

export const load: PageLoad = async ({ fetch }) => {
	const response = await fetch('/api/albums');
	const albums: Album[] = await response.json();
	return { albums };
};
