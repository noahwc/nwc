import { defineMain } from '@storybook/sveltekit/node';

/** @type {import('@storybook/sveltekit').StorybookConfig} */
export default defineMain({
	stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|ts|svelte)'],
	addons: ['@storybook/addon-docs', '@chromatic-com/storybook'],
	framework: '@storybook/sveltekit'
});
