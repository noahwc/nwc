import { defineMain } from '@storybook/sveltekit/node';

/** @type {import('@storybook/sveltekit').StorybookConfig} */
export default defineMain({
	stories: ['../src/**/*.stories.@(js|ts|svelte)'],
	addons: [],
	framework: '@storybook/sveltekit'
});
