import type { BlogFrontmatter } from '#lib/utils/types.d.ts';
import type { PageLoad } from './$types';
import { error } from '@sveltejs/kit';

export const load: PageLoad = async ({ params }) => {
	try {
		const post = await import(`../../../content/blog/${params.slug}.md`);
		const { title, date } = post.metadata as BlogFrontmatter;
		const body = post.default;
		return {
			body,
			title,
			date
		};
	} catch {
		throw error(404, 'Post not found');
	}
};
