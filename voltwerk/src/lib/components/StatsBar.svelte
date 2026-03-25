<script lang="ts">
	import { ta } from '$lib/i18n';
	import { countUp, reveal } from '$lib/actions/reveal';
</script>

<section class="stats-bar" use:reveal={{ variant: 'fade', duration: 0.8 }}>
	<div class="container stats-grid">
		{#each $ta('stats_bar.items') as item, i}
			{@const stat = item as { value: string; suffix: string; label: string }}
			<div class="stat-cell">
				<div class="stat-row">
					<span class="stat-number" use:countUp={{ suffix: stat.suffix }}>{stat.value}</span>
				</div>
				<span class="stat-name mono">{stat.label}</span>
			</div>
		{/each}
	</div>
</section>

<style>
	.stats-bar {
		background: var(--c-surface);
		border-top: 1px solid var(--c-border);
		border-bottom: 1px solid var(--c-border);
		padding-block: var(--space-3xl);
	}

	.stats-grid {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		gap: 1px;
	}

	.stat-cell {
		text-align: center;
		padding: var(--space-md);
		position: relative;
	}

	.stat-cell:not(:last-child)::after {
		content: '';
		position: absolute;
		right: 0;
		top: 20%;
		height: 60%;
		width: 1px;
		background: var(--c-border);
	}

	.stat-number {
		font-family: var(--font-display);
		font-size: var(--fs-4xl);
		font-weight: var(--fw-extrabold);
		color: var(--c-text);
		letter-spacing: -0.04em;
		line-height: 1;
	}

	.stat-name {
		display: block;
		font-size: 0.6rem;
		color: var(--c-text-muted);
		text-transform: uppercase;
		letter-spacing: 0.12em;
		margin-top: var(--space-sm);
	}

	@media (max-width: 1024px) {
		.stats-grid {
			grid-template-columns: repeat(3, 1fr);
		}
		.stat-cell:nth-child(3)::after {
			display: none;
		}
	}

	@media (max-width: 480px) {
		.stats-grid {
			grid-template-columns: repeat(2, 1fr);
		}
		.stat-cell:nth-child(even)::after {
			display: none;
		}
	}
</style>
