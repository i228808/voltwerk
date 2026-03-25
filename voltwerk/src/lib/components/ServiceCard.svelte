<script lang="ts">
	let { title, desc, index = 0 }: { title: string; desc: string; index?: number } = $props();
</script>

<div class="service-card">
	<div class="card-index mono">{String(index + 1).padStart(2, '0')}</div>
	<div class="card-rule"></div>
	<h3 class="card-title">{title}</h3>
	<p class="card-desc">{desc}</p>
	<div class="card-hover-glow"></div>
</div>

<style>
	.service-card {
		padding: var(--space-xl) var(--space-lg);
		position: relative;
		overflow: hidden;
		background: transparent;
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
		transition: border-color 0.4s ease, transform 0.4s var(--ease-out-expo), box-shadow 0.5s ease;
	}

	.service-card:hover {
		transform: translateY(-6px);
		border-color: var(--c-border-strong);
		box-shadow: 0 20px 60px rgba(0, 229, 255, 0.08), 0 8px 24px rgba(0, 0, 0, 0.3);
	}

	.card-index {
		font-size: 0.6rem;
		font-weight: var(--fw-semibold);
		color: var(--c-accent);
		letter-spacing: 0.1em;
		margin-bottom: var(--space-md);
	}

	.card-rule {
		width: 24px;
		height: 1px;
		background: var(--c-accent-dim);
		margin-bottom: var(--space-lg);
		transition: width 0.4s var(--ease-out-expo);
	}

	.service-card:hover .card-rule {
		width: 48px;
		background: var(--c-accent);
	}

	.card-title {
		font-size: var(--fs-lg);
		font-weight: var(--fw-semibold);
		margin-bottom: var(--space-sm);
		letter-spacing: -0.01em;
	}

	.card-desc {
		font-size: var(--fs-sm);
		color: var(--c-text-secondary);
		line-height: 1.65;
	}

	.card-hover-glow {
		position: absolute;
		bottom: -60%;
		right: -30%;
		width: 250px;
		height: 250px;
		background: radial-gradient(circle, rgba(0, 229, 255, 0.12) 0%, transparent 70%);
		opacity: 0;
		transition: opacity 0.5s ease;
		pointer-events: none;
	}

	.service-card:hover .card-hover-glow {
		opacity: 1;
	}
</style>
