import type { ResolvedPathname } from '$app/types';

export type Image = {
	sources: Record<string, string>;
	img: { src: string; w: number; h: number };
};

export type Photo = {
	id: string;
	title: string;
	date: string;
	description?: string;
	url: Image;
};

export type Album = {
	slug: string;
	title: string;
	description?: string;
	cover?: Image;
	images: Photo[];
};

export type AlbumThumb = {
	url: Image;
	alt: string;
	href: ResolvedPathname;
};

export type BlogFrontmatter = {
	[key: string]: string;
};
