<script lang="ts">
	import { reveal } from '$lib/actions/reveal';

	let { tag = '', headline = '', align = 'left' }: { tag?: string; headline?: string; align?: 'left' | 'center' } = $props();
</script>

<div class="section-heading" class:center={align === 'center'} use:reveal={{ variant: 'fade', duration: 0.8 }}>
	{#if tag}
		<div class="section-tag-wrap">
			<span class="section-tag-line"></span>
			<span class="section-tag mono">{tag}</span>
			{#if align === 'center'}
				<span class="section-tag-line"></span>
			{/if}
		</div>
	{/if}
	{#if headline}
		<h2 class="section-title">{headline}</h2>
	{/if}
</div>

<style>
	.section-heading {
		margin-bottom: var(--space-3xl);
	}

	.section-heading.center {
		text-align: center;
	}

	.section-tag-wrap {
		display: flex;
		align-items: center;
		gap: var(--space-md);
		margin-bottom: var(--space-md);
	}

	.center .section-tag-wrap {
		justify-content: center;
	}

	.section-tag-line {
		width: 24px;
		height: 1px;
		background: var(--c-accent-dim);
	}

	.section-tag {
		font-size: 0.65rem;
		font-weight: var(--fw-medium);
		text-transform: uppercase;
		letter-spacing: 0.2em;
		color: var(--c-accent);
	}

	.section-title {
		max-width: 640px;
		letter-spacing: -0.025em;
	}

	.center .section-title {
		margin-inline: auto;
	}
</style>
