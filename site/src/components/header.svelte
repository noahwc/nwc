<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import type { ResolvedPathname } from '$app/types';

	interface NavItem {
		url: ResolvedPathname;
		label: string;
	}

	const links: NavItem[] = [
		{ url: resolve('/'), label: 'Home' },
		{ url: resolve('/photos'), label: 'Pictures' },
		{ url: resolve('/albums'), label: 'Albums' },
		{ url: resolve('/about'), label: 'About' }
	];
</script>

<nav>
	{#each links as link (link.label)}
		<a class:active={page.url.pathname === link.url} href={link.url}>{link.label}</a>
	{/each}
</nav>

<style>
	nav {
		display: flex;
		justify-content: center;
		gap: var(--space-x-large);
		padding: var(--space-x-large);
		font-size: var(--text-size);
	}

	a.active {
		text-decoration: underline;
	}
</style>
