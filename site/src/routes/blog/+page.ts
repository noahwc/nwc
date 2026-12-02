import type { PageLoad } from './$types';
import { resolve } from '$app/paths';

export const load: PageLoad = async ({ fetch }) => {
	const response = await fetch(resolve('/api/[postType]', { postType: 'blog' }));
	const posts = await response.json();

	return {
		posts
	};
};
