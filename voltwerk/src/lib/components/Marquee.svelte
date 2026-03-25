<script lang="ts">
	let { items = [], speed = 40, reverse = false }: { items: string[]; speed?: number; reverse?: boolean } = $props();
	const doubled = $derived([...items, ...items]);
</script>

<div class="marquee" aria-hidden="true">
	<div class="marquee-track" class:reverse style="--speed: {speed}s">
		{#each doubled as item}
			<span class="marquee-item">{item}</span>
			<span class="marquee-separator">—</span>
		{/each}
	</div>
</div>

<style>
	.marquee {
		overflow: hidden;
		padding-block: var(--space-xl);
		border-top: 1px solid var(--c-border);
		border-bottom: 1px solid var(--c-border);
		background: var(--c-surface);
		mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
		-webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
	}

	.marquee-track {
		display: flex;
		gap: 0;
		width: max-content;
		animation: marquee-scroll var(--speed) linear infinite;
	}

	.marquee-track.reverse {
		animation-direction: reverse;
	}

	@keyframes marquee-scroll {
		from { transform: translateX(0); }
		to { transform: translateX(-50%); }
	}

	.marquee-item {
		font-family: var(--font-display);
		font-size: clamp(1.5rem, 3vw, 3rem);
		font-weight: var(--fw-extrabold);
		letter-spacing: -0.03em;
		color: var(--c-text-dim);
		white-space: nowrap;
		text-transform: uppercase;
		transition: color 0.3s ease;
	}

	.marquee-separator {
		color: var(--c-accent-dim);
		font-size: clamp(1rem, 2vw, 1.5rem);
		padding-inline: var(--space-lg);
		display: flex;
		align-items: center;
		opacity: 0.3;
	}

	@media (prefers-reduced-motion: reduce) {
		.marquee-track {
			animation: none;
			flex-wrap: wrap;
			justify-content: center;
			gap: var(--space-md);
		}
	}
</style>
