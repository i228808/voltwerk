<script lang="ts">
	let { title, desc, metric, metric_label, index = 0 }:
		{ title: string; desc: string; metric: string; metric_label: string; index?: number } = $props();
</script>

<article class="diff-card">
	<div class="card-left">
		<span class="card-idx mono">{String(index + 1).padStart(2, '0')}</span>
		<div class="metric-block">
			<span class="metric-value">{metric}</span>
			<span class="metric-label mono">{metric_label}</span>
		</div>
	</div>
	<div class="card-right">
		<h3 class="card-title">{title}</h3>
		<p class="card-desc">{desc}</p>
	</div>
</article>

<style>
	.diff-card {
		display: grid;
		grid-template-columns: 200px 1fr;
		gap: var(--space-xl);
		padding: var(--space-xl);
		background: var(--c-surface);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
		transition: border-color 0.3s ease, transform 0.3s var(--ease-out-expo);
	}

	.diff-card:hover {
		border-color: var(--c-border-strong);
		transform: translateX(4px);
	}

	.card-left {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}

	.card-idx {
		font-size: 0.55rem;
		letter-spacing: 0.15em;
		color: var(--c-text-dim);
	}

	.metric-block {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.metric-value {
		font-family: var(--font-display);
		font-size: var(--fs-4xl);
		font-weight: var(--fw-extrabold);
		color: var(--c-accent);
		letter-spacing: -0.04em;
		line-height: 1;
	}

	.metric-label {
		font-size: 0.55rem;
		color: var(--c-text-muted);
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.card-right {
		display: flex;
		flex-direction: column;
		justify-content: center;
	}

	.card-title {
		font-family: var(--font-heading);
		font-size: var(--fs-lg);
		font-weight: var(--fw-semibold);
		letter-spacing: -0.01em;
		margin-bottom: var(--space-sm);
	}

	.card-desc {
		font-size: var(--fs-sm);
		color: var(--c-text-secondary);
		line-height: 1.65;
	}

	@media (max-width: 640px) {
		.diff-card {
			grid-template-columns: 1fr;
			gap: var(--space-md);
		}

		.card-left {
			flex-direction: row;
			align-items: center;
			gap: var(--space-lg);
		}
	}
</style>
