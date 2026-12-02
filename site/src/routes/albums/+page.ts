import type { PageLoad } from './$types';
import { resolve } from '$app/paths';
import type { Album } from '#lib/types.ts';

export const load: PageLoad = async ({ fetch }) => {
	const response = await fetch(resolve('/api/[postType]', { postType: 'albums' }));
	const albums: Album[] = await response.json();
	return { albums };
};
