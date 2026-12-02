<script lang="ts">
	import { readableDateTransform } from '#lib/utils/utils.ts';

	let { data } = $props();

	const date_string = $derived(readableDateTransform(data.date || ''));
	const Body = $derived(data.body);
</script>

<article>
	<h1>{data.title}</h1>
	<p class="description">Published: {date_string}</p>
	<br />
	<Body />
</article>

<style>
	.description {
		color: var(--text-soft);
	}
</style>
