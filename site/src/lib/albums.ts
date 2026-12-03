import { parse as parseYaml } from 'yaml';
import { albumSources } from './content';
import { getPhotos } from './photos';
import type { Album, Photo } from './types';
import { stem } from './utils';

type EntryCfg = string | { id: string; title?: string; description?: string };
type AlbumCfg = { title: string; description?: string; cover?: string; images: EntryCfg[] };

const build = (path: string, raw: string, byId: Map<string, Photo>): Album => {
	const cfg = (parseYaml(raw) ?? {}) as AlbumCfg;

	const images: Photo[] = (cfg.images ?? [])
		.map((entry) => {
			const id = typeof entry === 'string' ? entry : entry.id;
			const base = byId.get(id);
			if (!base) return null;
			if (typeof entry === 'string') return base;
			return {
				...base,
				title: entry.title ?? base.title,
				description: entry.description ?? base.description
			};
		})
		.filter((e): e is Photo => e !== null);

	return {
		slug: stem(path),
		title: cfg.title ?? stem(path),
		description: cfg.description,
		cover: byId.get(cfg.cover ?? images[0]?.id ?? '')?.url,
		images
	} satisfies Album;
};

const loadAlbums = async (): Promise<Album[]> => {
	const byId = new Map((await getPhotos()).map((p) => [p.id, p] as const));
	return Object.entries(albumSources).map(([path, raw]) => build(path, raw, byId));
};

let albumsPromise: Promise<Album[]> | undefined;

/** All albums, in filesystem order. Server-only (imports photos). */
export const getAlbums = (): Promise<Album[]> => (albumsPromise ??= loadAlbums());
