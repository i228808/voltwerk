<script lang="ts">
	import { t } from '$lib/i18n';

	let { title, category, date, size }: { title: string; category: string; date: string; size: string } = $props();

	const categoryColors: Record<string, string> = {
		datasheets: 'var(--c-accent)',
		whitepapers: 'var(--c-green)',
		certifications: '#FFB800',
		manuals: '#A78BFA'
	};

	const badgeColor = $derived(categoryColors[category] ?? 'var(--c-accent)');
</script>

<div class="doc-card">
	<div class="doc-icon">
		<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
			<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
			<polyline points="14 2 14 8 20 8" />
			<line x1="16" y1="13" x2="8" y2="13" />
			<line x1="16" y1="17" x2="8" y2="17" />
		</svg>
	</div>
	<div class="doc-content">
		<span class="doc-badge mono" style="--badge-color: {badgeColor}">{category}</span>
		<h4 class="doc-title">{title}</h4>
		<div class="doc-meta mono">
			<span>{date}</span>
			<span class="meta-sep">/</span>
			<span>{size}</span>
		</div>
	</div>
	<button class="btn btn-outline doc-dl">
		<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
			<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
			<polyline points="7 10 12 15 17 10" />
			<line x1="12" y1="15" x2="12" y2="3" />
		</svg>
		{$t('documents_page.download')}
	</button>
</div>

<style>
	.doc-card {
		display: flex;
		align-items: center;
		gap: var(--space-lg);
		padding: var(--space-md) var(--space-lg);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
		background: var(--c-surface);
		transition: transform 0.3s var(--ease-out-expo), box-shadow 0.4s ease, border-color 0.3s ease;
	}

	.doc-card:hover {
		transform: translateY(-2px);
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.25);
		border-color: var(--c-border-strong);
	}

	.doc-icon {
		flex-shrink: 0;
		width: 40px;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--c-text-muted);
	}

	.doc-content {
		flex: 1;
		min-width: 0;
	}

	.doc-badge {
		display: inline-block;
		font-size: 0.55rem;
		font-weight: var(--fw-semibold);
		text-transform: uppercase;
		letter-spacing: 0.12em;
		color: var(--badge-color, var(--c-accent));
		background: color-mix(in srgb, var(--badge-color, var(--c-accent)) 10%, transparent);
		padding: 0.1rem 0.5rem;
		border-radius: var(--radius-sm);
		margin-bottom: var(--space-xs);
	}

	.doc-title {
		font-size: var(--fs-sm);
		font-weight: var(--fw-medium);
		margin-bottom: 2px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.doc-meta {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		font-size: 0.65rem;
		color: var(--c-text-dim);
		letter-spacing: 0.04em;
	}

	.meta-sep {
		opacity: 0.4;
	}

	.doc-dl {
		flex-shrink: 0;
		font-size: 0.65rem;
		padding: 0.4rem 0.9rem;
		gap: var(--space-xs);
	}

	@media (max-width: 600px) {
		.doc-card {
			flex-direction: column;
			align-items: flex-start;
		}

		.doc-dl {
			width: 100%;
		}
	}
</style>
