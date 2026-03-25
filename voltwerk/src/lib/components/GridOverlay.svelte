<div class="grid-overlay" aria-hidden="true">
	{#each Array(12) as _}
		<div class="grid-line"></div>
	{/each}
</div>

<style>
	.grid-overlay {
		position: absolute;
		inset: 0;
		display: grid;
		grid-template-columns: repeat(12, 1fr);
		pointer-events: none;
		z-index: 0;
		opacity: 0.25;
	}

	.grid-line {
		border-right: 1px solid var(--c-border);
		height: 100%;
	}

	.grid-line:last-child {
		border-right: none;
	}

	@media (max-width: 768px) {
		.grid-overlay {
			grid-template-columns: repeat(4, 1fr);
			opacity: 0.15;
		}
		.grid-line:nth-child(n + 5) {
			display: none;
		}
	}
</style>
