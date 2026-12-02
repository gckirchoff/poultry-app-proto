<script lang="ts">
	import type { Snippet } from 'svelte';

	// import favicon from '#lib/assets/favicon.svg';

	let { children }: { children: Snippet } = $props();
	const title = 'Poultry Profit Tracker';
	// const href = 'https://svelte.dev/playground/cd900605ab2f4e7c8db4efa375b853f5?version=5.59.2';
	let prefersDark = $state(true);
	let isDark = $state(true);

	// function switchTheme() {
	// 	const value = isDark ? 'light' : 'dark';

	// 	isDark = value === 'dark';
	// 	localStorage.setItem('sv:theme', isDark === prefersDark ? 'system' : value);
	// }

	$effect(() => {
		document.documentElement.classList.remove('light', 'dark');
		prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

		const theme = localStorage.getItem('sv:theme');

		isDark = !theme ? prefersDark : theme === 'dark' || (theme === 'system' && prefersDark);

		document.documentElement.classList.add(isDark ? 'dark' : 'light');
	});
</script>

<svelte:head>
	<title>--from-playground {title}</title>

	<script>
		{
			const theme = localStorage.getItem('sv:theme');

			document.documentElement.classList.add(
				!theme || theme === 'system'
					? window.matchMedia('(prefers-color-scheme: dark)').matches
						? 'dark'
						: 'light'
					: theme
			);
		}
	</script>
</svelte:head>

<div class="layout">
	<main class="content">{@render children()}</main>
</div>

<style>
	:global(body) {
		margin: 0;
	}

	:global(html) {
		margin: 0;
		--bg-1: hsl(0, 0%, 100%);
		--bg-2: hsl(206, 20%, 90%);
		--bg-3: hsl(206, 20%, 80%);
		--navbar-bg: #fff;
		--fg-1: hsl(0, 0%, 13%);
		--fg-2: hsl(0, 0%, 50%);
		--fg-3: hsl(0, 0%, 60%);
		--link: hsl(208, 77%, 47%);
		--border-radius: 4px;
		--font:
			-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans',
			'Helvetica Neue', sans-serif;
		color-scheme: light;
		background: var(--bg-1);
		color: var(--fg-1);
		font-family: var(--font);
		line-height: 1.5;
		height: calc(100vh - 2rem);
		accent-color: var(--link) !important;
		min-height: 100vh;
		background-color: var(--bg-1);
	}

	:global(html.dark) {
		color-scheme: dark;
		--bg-1: hsl(0, 0%, 18%);
		--bg-2: hsl(0, 0%, 30%);
		--bg-3: hsl(0, 0%, 40%);
		--navbar-bg: hsl(220, 14%, 16%);
		--fg-1: hsl(0, 0%, 75%);
		--fg-2: hsl(0, 0%, 40%);
		--fg-3: hsl(0, 0%, 30%);
		--link: hsl(206, 96%, 72%);
	}

	.content {
		padding: 1rem;
		color: var(--fg-1);
	}
</style>
