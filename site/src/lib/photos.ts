import exifr from 'exifr';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { photoAssets } from './content';
import type { Photo } from './types';
import { stem } from './utils';

type Override = { title?: string; date?: string; description?: string };

const ROOT = process.cwd();
const metaFile = join(ROOT, 'src/content/photos.meta.yaml');
const overrides: Record<string, Override> = existsSync(metaFile)
	? ((parseYaml(readFileSync(metaFile, 'utf8')) ?? {}) as Record<string, Override>)
	: {};

const dateOf = async (abs: string): Promise<string> => {
	try {
		const exif = await exifr.parse(await readFile(abs), { exif: true });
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
};

const loadPhotos = async (): Promise<Photo[]> => {
	const photos: Photo[] = [];
	for (const [filepath, url] of Object.entries(photoAssets)) {
		const id = stem(filepath);
		const ov = overrides[id] ?? {};
		photos.push({
			id,
			title: ov.title ?? id,
			date: ov.date ?? (await dateOf(join(ROOT, filepath.slice(1)))),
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
