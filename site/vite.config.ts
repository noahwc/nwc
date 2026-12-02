import process from 'node:process';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-static';

// GitHub Pages sets BASE_PATH (e.g. /nwc for a project site) via actions/configure-pages
const base = (process.argv.includes('dev') ? '' : (process.env.BASE_PATH ?? '')) as
	'' | `/${string}`;

export default defineConfig({
	plugins: [
		// must come before the SvelteKit plugin
		enhancedImages(),
		mdsvex({ extensions: ['.md'] }),
		sveltekit({
			adapter: adapter({ fallback: '404.html' }),
			paths: { base },
			prerender: {
				entries: ['*', '/api/blog', '/api/photos', '/api/albums']
			}
		})
	]
});
