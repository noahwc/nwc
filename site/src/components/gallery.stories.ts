import type { Meta, StoryObj } from '@storybook/sveltekit';
import { resolve } from '$app/paths';
import { photoAssets } from '#lib/content.ts';
import { stem } from '#lib/path-utils.ts';
import type { AlbumThumb } from '#lib/types.ts';
import Gallery from './gallery.svelte';

const items: AlbumThumb[] = Object.entries(photoAssets)
	.slice(0, 3)
	.map(([path, url]) => ({
		url,
		alt: stem(path),
		href: resolve('/photos/[id]', { id: stem(path) })
	}));

const meta = {
	title: 'Components/Gallery',
	component: Gallery,
	args: { items }
} satisfies Meta<typeof Gallery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { items: [] } };
