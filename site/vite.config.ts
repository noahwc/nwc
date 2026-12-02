import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-static';

export default defineConfig({
	plugins: [
		// must come before the SvelteKit plugin
		enhancedImages(),
		mdsvex({ extensions: ['.md'] }),
		sveltekit({
			adapter: adapter({ fallback: '404.html' }),
			prerender: {
				entries: ['*', '/api/blog', '/api/photos', '/api/albums']
			}
		})
	]
});
