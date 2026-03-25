<script lang="ts">
	import { t } from '$lib/i18n';

	let { title, category, date, read_time, excerpt }: {
		title: string; category: string; date: string; read_time: string; excerpt: string
	} = $props();

	const categoryColors: Record<string, string> = {
		'Whitepaper': 'var(--c-accent)',
		'Technical Note': 'var(--c-green)',
		'Company News': '#FFB800',
		'Research': '#A78BFA'
	};

	const color = $derived(categoryColors[category] ?? 'var(--c-accent)');
</script>

<article class="insight-card">
	<div class="card-top">
		<span class="card-badge mono" style="--badge-color: {color}">{category}</span>
		<div class="card-meta mono">
			<span>{date}</span>
			<span class="meta-sep">/</span>
			<span>{read_time}</span>
		</div>
	</div>
	<h4 class="card-title">{title}</h4>
	<p class="card-excerpt">{excerpt}</p>
	<span class="card-link">
		{$t('insights.read_more')}
		<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
			<line x1="5" y1="12" x2="19" y2="12" />
			<polyline points="12 5 19 12 12 19" />
		</svg>
	</span>
</article>

<style>
	.insight-card {
		padding: var(--space-xl);
		background: var(--c-surface);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
		display: flex;
		flex-direction: column;
		transition: transform 0.4s var(--ease-out-expo), box-shadow 0.5s ease, border-color 0.3s ease;
	}

	.insight-card:hover {
		transform: translateY(-4px);
		box-shadow: 0 16px 48px rgba(0, 0, 0, 0.3);
		border-color: var(--c-border-strong);
	}

	.card-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: var(--space-md);
	}

	.card-badge {
		font-size: 0.55rem;
		font-weight: var(--fw-semibold);
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--badge-color, var(--c-accent));
		background: color-mix(in srgb, var(--badge-color, var(--c-accent)) 10%, transparent);
		padding: 0.15rem 0.5rem;
		border-radius: var(--radius-sm);
	}

	.card-meta {
		font-size: 0.6rem;
		color: var(--c-text-dim);
		letter-spacing: 0.04em;
		display: flex;
		gap: var(--space-xs);
	}

	.meta-sep {
		opacity: 0.4;
	}

	.card-title {
		font-family: var(--font-heading);
		font-size: var(--fs-md);
		font-weight: var(--fw-semibold);
		line-height: 1.35;
		margin-bottom: var(--space-sm);
		letter-spacing: -0.01em;
	}

	.card-excerpt {
		font-size: var(--fs-sm);
		color: var(--c-text-secondary);
		line-height: 1.6;
		flex: 1;
		margin-bottom: var(--space-lg);
	}

	.card-link {
		display: inline-flex;
		align-items: center;
		gap: var(--space-sm);
		font-family: var(--font-heading);
		font-size: var(--fs-sm);
		font-weight: var(--fw-medium);
		color: var(--c-accent);
		transition: gap 0.3s var(--ease-out-expo);
		cursor: pointer;
	}

	.insight-card:hover .card-link {
		gap: var(--space-md);
	}

	.card-link svg {
		transition: transform 0.3s var(--ease-out-expo);
	}

	.insight-card:hover .card-link svg {
		transform: translateX(4px);
	}
</style>
