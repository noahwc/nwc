import { getAlbums } from '#lib/albums.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({ albums: await getAlbums() });
