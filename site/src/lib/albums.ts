import { parse as parseYaml } from 'yaml';
import { albumSources } from './content';
import { getPhotos } from './photos';
import { stem } from './path-utils';
import type { Album, Image, Photo } from './types';

type EntryCfg = string | { id: string; title?: string; description?: string };
type AlbumCfg = { title: string; description?: string; cover?: string; images: EntryCfg[] };

const build = async (path: string, raw: string): Promise<Album> => {
	const cfg = (parseYaml(raw) ?? {}) as AlbumCfg;
	const byId = new Map((await getPhotos()).map((p) => [p.id, p] as const));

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

	const cover = byId.get(cfg.cover ?? images[0]?.id ?? '')?.url as Image | undefined;

	return {
		slug: stem(path),
		title: cfg.title ?? stem(path),
		description: cfg.description,
		cover,
		images
	} satisfies Album;
};

let albumsPromise: Promise<Album[]> | undefined;

/** All albums, in filesystem order. Server-only (imports photos). */
export const getAlbums = (): Promise<Album[]> =>
	(albumsPromise ??= Promise.all(Object.entries(albumSources).map(([p, raw]) => build(p, raw))));
