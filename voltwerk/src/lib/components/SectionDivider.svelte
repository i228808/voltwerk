<script lang="ts">
	let { variant = 'line' }: { variant?: 'line' | 'dots' | 'fade' } = $props();
</script>

<div class="divider divider--{variant}" aria-hidden="true">
	{#if variant === 'dots'}
		<span class="dot"></span>
		<span class="dot"></span>
		<span class="dot"></span>
	{/if}
</div>

<style>
	.divider {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.divider--line {
		height: 1px;
		background: linear-gradient(to right, transparent, var(--c-border-strong) 20%, var(--c-accent-dim) 50%, var(--c-border-strong) 80%, transparent);
	}

	.divider--dots {
		gap: var(--space-sm);
		padding-block: var(--space-xl);
	}

	.dot {
		width: 3px;
		height: 3px;
		border-radius: 50%;
		background: var(--c-accent-dim);
	}

	.divider--fade {
		height: 80px;
		background: linear-gradient(to bottom, transparent, var(--c-surface) 50%, transparent);
	}
</style>
