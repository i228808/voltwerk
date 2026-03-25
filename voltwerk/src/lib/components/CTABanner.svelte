<script lang="ts">
	import { reveal, parallax } from '$lib/actions/reveal';
	import { t } from '$lib/i18n';
</script>

<section class="cta-banner section">
	<div class="cta-glow-left" use:parallax={{ speed: -30 }}></div>
	<div class="cta-glow-right" use:parallax={{ speed: 20 }}></div>
	<div class="container cta-inner" use:reveal={{ variant: 'scale', duration: 0.9 }}>
		<span class="cta-eyebrow mono">Let's talk</span>
		<h2 class="cta-headline">{$t('cta_banner.headline')}</h2>
		<p class="cta-sub">{$t('cta_banner.sub')}</p>
		<a href="/contact" class="btn btn-primary cta-btn">{$t('cta_banner.btn')}</a>
	</div>
</section>

<style>
	.cta-banner {
		text-align: center;
		overflow: hidden;
		background: var(--c-surface);
		border-top: 1px solid var(--c-border);
		border-bottom: 1px solid var(--c-border);
		position: relative;
	}

	.cta-inner {
		position: relative;
		z-index: 1;
	}

	.cta-eyebrow {
		display: block;
		font-size: 0.6rem;
		font-weight: var(--fw-medium);
		letter-spacing: 0.25em;
		text-transform: uppercase;
		color: var(--c-accent);
		margin-bottom: var(--space-lg);
	}

	.cta-headline {
		font-family: var(--font-display);
		font-weight: var(--fw-extrabold);
		font-size: var(--fs-4xl);
		letter-spacing: -0.03em;
		margin-bottom: var(--space-md);
	}

	.cta-sub {
		color: var(--c-text-secondary);
		font-size: var(--fs-md);
		max-width: 440px;
		margin-inline: auto;
		margin-bottom: var(--space-2xl);
		line-height: 1.7;
	}

	.cta-btn {
		padding: 1rem 2.5rem;
	}

	.cta-glow-left,
	.cta-glow-right {
		position: absolute;
		width: 400px;
		height: 400px;
		border-radius: 50%;
		pointer-events: none;
		opacity: 0.08;
	}

	.cta-glow-left {
		bottom: -150px;
		left: -120px;
		background: radial-gradient(circle, var(--c-accent) 0%, transparent 70%);
	}

	.cta-glow-right {
		top: -150px;
		right: -120px;
		background: radial-gradient(circle, var(--c-green) 0%, transparent 70%);
	}

	@media (max-width: 768px) {
		.cta-headline {
			font-size: var(--fs-2xl);
		}
	}
</style>
