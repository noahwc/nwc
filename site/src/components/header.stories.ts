import type { Meta, StoryObj } from '@storybook/sveltekit';
import { page } from '$app/state';
import { expect } from 'storybook/test';
import Header from './header.svelte';

const setPathname = (pathname: string) => {
	Object.assign(page, { url: new URL(pathname, 'http://localhost') });
};

const meta = {
	title: 'Components/Header',
	component: Header,
	beforeEach: () => setPathname('/photos')
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OnPhotos: Story = {
	play: async ({ canvasElement }) => {
		const active = canvasElement.querySelector('a.active');
		expect(active?.textContent?.trim()).toBe('Pictures');
	}
};

export const OnHome: Story = {
	beforeEach: () => setPathname('/'),
	play: async ({ canvasElement }) => {
		const active = canvasElement.querySelector('a.active');
		expect(active?.textContent?.trim()).toBe('Home');
	}
};
