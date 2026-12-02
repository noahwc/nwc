import type { PageLoad } from './$types';
import { error } from '@sveltejs/kit';
import { blogSlugs } from '#lib/content.ts';
import type { BlogFrontmatter } from '#lib/types.ts';

export const entries = () => blogSlugs.map((slug) => ({ slug }));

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
