<script lang="ts">
	let { items }: { items: { q: string; a: string }[] } = $props();
	let openIndex = $state<number | null>(null);

	function toggle(i: number) {
		openIndex = openIndex === i ? null : i;
	}
</script>

<div class="faq-list">
	{#each items as item, i}
		<div class="faq-item" class:open={openIndex === i}>
			<button class="faq-trigger" onclick={() => toggle(i)}>
				<span class="faq-idx mono">{String(i + 1).padStart(2, '0')}</span>
				<span class="faq-question">{item.q}</span>
				<span class="faq-icon">
					<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
						<line x1="8" y1="2" x2="8" y2="14" class="v-line" />
						<line x1="2" y1="8" x2="14" y2="8" />
					</svg>
				</span>
			</button>
			<div class="faq-answer-wrapper">
				<p class="faq-answer">{item.a}</p>
			</div>
		</div>
	{/each}
</div>

<style>
	.faq-list {
		display: flex;
		flex-direction: column;
	}

	.faq-item {
		border-bottom: 1px solid var(--c-border);
	}

	.faq-trigger {
		width: 100%;
		display: flex;
		align-items: center;
		gap: var(--space-md);
		padding: var(--space-lg) 0;
		background: none;
		border: none;
		color: var(--c-text);
		cursor: pointer;
		text-align: left;
		transition: color 0.2s ease;
	}

	.faq-trigger:hover {
		color: var(--c-accent);
	}

	.faq-idx {
		font-size: 0.6rem;
		color: var(--c-text-dim);
		letter-spacing: 0.1em;
		min-width: 2rem;
	}

	.faq-question {
		flex: 1;
		font-family: var(--font-heading);
		font-size: var(--fs-md);
		font-weight: var(--fw-medium);
	}

	.faq-icon {
		color: var(--c-text-muted);
		transition: color 0.2s ease;
		flex-shrink: 0;
	}

	.faq-item.open .faq-icon {
		color: var(--c-accent);
	}

	.faq-icon .v-line {
		transition: transform 0.3s ease, opacity 0.3s ease;
		transform-origin: center;
	}

	.faq-item.open .faq-icon .v-line {
		transform: scaleY(0);
		opacity: 0;
	}

	.faq-answer-wrapper {
		display: grid;
		grid-template-rows: 0fr;
		transition: grid-template-rows 0.4s var(--ease-out-expo);
	}

	.faq-item.open .faq-answer-wrapper {
		grid-template-rows: 1fr;
	}

	.faq-answer {
		overflow: hidden;
		font-size: var(--fs-sm);
		color: var(--c-text-secondary);
		line-height: 1.7;
		padding-left: calc(2rem + var(--space-md));
	}

	.faq-item.open .faq-answer {
		padding-bottom: var(--space-lg);
	}
</style>
