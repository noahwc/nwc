import exifr from 'exifr';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { photoAssets } from './content';
import { stem } from './path-utils';
import type { Photo } from './types';

type Override = { title?: string; date?: string; description?: string };

const ROOT = process.cwd();
const overrides = (() => {
	const file = join(ROOT, 'src/content/photos.meta.yaml');
	if (!existsSync(file)) return {} as Record<string, Override>;
	return (parseYaml(readFileSync(file, 'utf8')) ?? {}) as Record<string, Override>;
})();

const dateCache: Record<string, string> = {};
const dateOf = async (id: string, abs: string): Promise<string> => {
	if (dateCache[id]) return dateCache[id];
	const date = await (async () => {
		try {
			const exif = await exifr.parse(abs, { exif: true });
			const d = exif?.DateTimeOriginal ?? exif?.CreateDate ?? exif?.ModifyDate;
			if (d instanceof Date) return d.toISOString();
		} catch {
			/* no exif */
		}
		try {
			return statSync(abs).mtime.toISOString();
		} catch {
			return '';
		}
	})();
	dateCache[id] = date;
	return date;
};

const loadPhotos = async (): Promise<Photo[]> => {
	const photos: Photo[] = [];
	for (const [filepath, url] of Object.entries(photoAssets)) {
		const id = stem(filepath);
		const abs = join(ROOT, filepath.slice(1));
		const ov = overrides[id] ?? {};
		photos.push({
			id,
			title: ov.title ?? id,
			date: ov.date ?? (await dateOf(id, abs)),
			description: ov.description,
			url
		});
	}
	photos.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
	return photos;
};

let photosPromise: Promise<Photo[]> | undefined;

/** Every photo as a record, newest-first. Server-only (fs + exifr). */
export const getPhotos = (): Promise<Photo[]> => (photosPromise ??= loadPhotos());
