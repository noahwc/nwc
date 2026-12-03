import { blogSources } from '#lib/content.ts';
import type { PageServerLoad } from './$types';
import { stem } from '#lib/utils.ts';

type BlogModule = { metadata: Record<string, string> };

export const load: PageServerLoad = async () => {
	const posts = await Promise.all(
		Object.entries(blogSources).map(async ([filepath, resolver]) => {
			const { metadata } = (await resolver()) as BlogModule;
			return { meta: metadata, slug: stem(filepath) };
		})
	);
	return { posts };
};
