<script lang="ts">
	let { title, client, category, desc, stats, index = 0 }:
		{ title: string; client: string; category: string; desc: string; stats: string[]; index?: number } = $props();

	const categoryColors: Record<string, string> = {
		'Automotive': 'var(--c-accent)',
		'Energy': 'var(--c-green)',
		'Industrial': '#FFB800',
		'Aerospace': '#A78BFA'
	};

	const color = $derived(categoryColors[category] ?? 'var(--c-accent)');
</script>

<article class="project-card">
	<div class="card-header">
		<div class="card-meta">
			<span class="card-category mono" style="color: {color}">{category}</span>
			<span class="card-divider">/</span>
			<span class="card-client mono">{client}</span>
		</div>
		<span class="card-index mono">{String(index + 1).padStart(2, '0')}</span>
	</div>

	<h3 class="card-title">{title}</h3>
	<p class="card-desc">{desc}</p>

	<div class="card-stats">
		{#each stats as stat}
			<div class="stat-chip mono">
				{stat}
			</div>
		{/each}
	</div>

	<div class="card-accent-line" style="background: {color}"></div>
</article>

<style>
	.project-card {
		padding: var(--space-xl);
		background: var(--c-surface);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
		position: relative;
		overflow: hidden;
		transition: transform 0.4s var(--ease-out-expo), box-shadow 0.5s ease, border-color 0.3s ease;
		display: flex;
		flex-direction: column;
	}

	.project-card:hover {
		transform: translateY(-6px);
		box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
		border-color: var(--c-border-strong);
	}

	.card-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: var(--space-lg);
	}

	.card-meta {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
	}

	.card-category {
		font-size: 0.6rem;
		font-weight: var(--fw-semibold);
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.card-divider {
		color: var(--c-text-dim);
		font-size: var(--fs-xs);
	}

	.card-client {
		font-size: 0.6rem;
		color: var(--c-text-muted);
		letter-spacing: 0.05em;
	}

	.card-index {
		font-size: 0.6rem;
		color: var(--c-text-dim);
		letter-spacing: 0.1em;
	}

	.card-title {
		font-family: var(--font-heading);
		font-size: var(--fs-xl);
		font-weight: var(--fw-semibold);
		letter-spacing: -0.01em;
		margin-bottom: var(--space-md);
		line-height: 1.25;
	}

	.card-desc {
		font-size: var(--fs-sm);
		color: var(--c-text-secondary);
		line-height: 1.65;
		margin-bottom: var(--space-lg);
		flex: 1;
	}

	.card-stats {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs);
	}

	.stat-chip {
		padding: 0.25rem 0.6rem;
		background: rgba(0, 229, 255, 0.06);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-sm);
		font-size: 0.6rem;
		font-weight: var(--fw-medium);
		color: var(--c-text-secondary);
		letter-spacing: 0.03em;
		white-space: nowrap;
	}

	.card-accent-line {
		position: absolute;
		bottom: 0;
		left: 0;
		width: 0;
		height: 2px;
		transition: width 0.5s var(--ease-out-expo);
	}

	.project-card:hover .card-accent-line {
		width: 100%;
	}
</style>
