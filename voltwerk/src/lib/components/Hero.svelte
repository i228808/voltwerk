<script lang="ts">
	import { onMount } from 'svelte';
	import { t } from '$lib/i18n';
	import { gsap } from 'gsap';
	import { magnetic } from '$lib/actions/reveal';
	import CircuitBg from './CircuitBg.svelte';
	import GridOverlay from './GridOverlay.svelte';

	let heroEl: HTMLElement | undefined = $state();

	onMount(() => {
		if (!heroEl) return;

		const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReduced) {
			gsap.set(heroEl.querySelectorAll('.hero-word, .hero-sub, .hero-actions, .hero-visual, .hero-scroll-hint, .hero-eyebrow, .hero-badge'), { opacity: 1, y: 0, scale: 1, clipPath: 'none' });
			return;
		}

		const tl = gsap.timeline({ delay: 0.3 });

		tl.fromTo('.hero-eyebrow',
			{ opacity: 0, y: 20 },
			{ opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
		);

		tl.fromTo('.hero-word',
			{ y: 120, rotateX: 40, opacity: 0 },
			{ y: 0, rotateX: 0, opacity: 1, duration: 1, stagger: 0.08, ease: 'power4.out' },
			'-=0.3'
		);

		tl.fromTo('.hero-sub',
			{ opacity: 0, y: 30 },
			{ opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
			'-=0.5'
		);

		tl.fromTo('.hero-actions > *',
			{ opacity: 0, y: 20 },
			{ opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out' },
			'-=0.4'
		);

		tl.fromTo('.hero-badge',
			{ opacity: 0, scale: 0.8 },
			{ opacity: 1, scale: 1, duration: 0.5, stagger: 0.08, ease: 'back.out(2)' },
			'-=0.3'
		);

		tl.fromTo('.hero-visual',
			{ opacity: 0, scale: 0.8, rotate: -5 },
			{ opacity: 1, scale: 1, rotate: 0, duration: 1.2, ease: 'power3.out' },
			'-=1'
		);

		tl.fromTo('.hero-scroll-hint',
			{ opacity: 0 },
			{ opacity: 1, duration: 1, ease: 'power2.out' },
			'-=0.3'
		);

		gsap.to('.hero-visual', {
			y: 80,
			ease: 'none',
			scrollTrigger: {
				trigger: heroEl,
				start: 'top top',
				end: 'bottom top',
				scrub: true
			}
		});

		gsap.to('.hero-text', {
			y: 50,
			opacity: 0.3,
			ease: 'none',
			scrollTrigger: {
				trigger: heroEl,
				start: 'top top',
				end: 'bottom top',
				scrub: true
			}
		});
	});
</script>

<section class="hero" bind:this={heroEl}>
	<CircuitBg />
	<div class="hero-gradient"></div>
	<div class="container hero-content">
		<GridOverlay />
		<div class="hero-text">
			<div class="hero-eyebrow">
				<span class="eyebrow-line"></span>
				<span class="eyebrow-text mono">Precision Power Electronics</span>
			</div>
			<h1 class="hero-headline" style="perspective: 600px">
				{#each $t('hero.headline').split(' ') as word, i}
					<span class="hero-word">{word}</span>{' '}
				{/each}
			</h1>
			<p class="hero-sub">{$t('hero.sub')}</p>
			<div class="hero-actions">
				<a href="/services" class="btn btn-primary" use:magnetic={{ strength: 0.25 }}>{$t('hero.cta_primary')}</a>
				<a href="/contact" class="btn btn-outline" use:magnetic={{ strength: 0.25 }}>{$t('hero.cta_secondary')}</a>
			</div>
			<div class="hero-badges">
				<span class="hero-badge mono">ISO 26262 Certified</span>
				<span class="hero-badge mono">SiC & GaN Technology</span>
				<span class="hero-badge mono">Made in Germany</span>
			</div>
		</div>
		<div class="hero-visual" aria-hidden="true">
			<div class="visual-ring ring-outer"></div>
			<div class="visual-ring ring-mid"></div>
			<div class="visual-ring ring-inner"></div>
			<div class="visual-core">
				<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
					<polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" stroke="var(--c-accent)" stroke-width="0.5" opacity="0.5" />
					<polygon points="50,15 82,33 82,67 50,85 18,67 18,33" stroke="var(--c-accent)" stroke-width="0.3" opacity="0.25" />
					<polygon points="50,28 68,38 68,62 50,72 32,62 32,38" stroke="var(--c-accent)" stroke-width="0.3" opacity="0.15" />
					<circle cx="50" cy="50" r="8" fill="var(--c-accent)" opacity="0.7" />
					<circle cx="50" cy="50" r="4" fill="#fff" opacity="0.9" />
					<circle cx="50" cy="50" r="16" stroke="var(--c-accent)" stroke-width="0.3" opacity="0.4" stroke-dasharray="2 4" />
				</svg>
			</div>
			<div class="orbit-dot dot-1"></div>
			<div class="orbit-dot dot-2"></div>
			<div class="orbit-dot dot-3"></div>
		</div>
	</div>
	<div class="hero-scroll-hint" aria-hidden="true">
		<span class="scroll-text mono">Scroll</span>
		<div class="scroll-line"></div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		min-height: 100dvh;
		display: flex;
		align-items: center;
		overflow: hidden;
		padding-top: var(--nav-height);
	}

	.hero-gradient {
		position: absolute;
		inset: 0;
		background:
			radial-gradient(ellipse 50% 40% at 15% 50%, rgba(0, 229, 255, 0.05) 0%, transparent 70%),
			radial-gradient(ellipse 30% 50% at 85% 55%, rgba(57, 255, 20, 0.025) 0%, transparent 70%),
			linear-gradient(180deg, transparent 0%, transparent 70%, var(--c-base) 100%);
		pointer-events: none;
	}

	.hero-content {
		position: relative;
		z-index: 1;
		display: grid;
		grid-template-columns: 1.2fr 0.8fr;
		align-items: center;
		gap: var(--space-4xl);
		padding-block: var(--space-4xl);
	}

	.hero-eyebrow {
		display: flex;
		align-items: center;
		gap: var(--space-md);
		margin-bottom: var(--space-xl);
		opacity: 0;
	}

	.eyebrow-line {
		width: 32px;
		height: 1px;
		background: var(--c-accent);
	}

	.eyebrow-text {
		font-size: 0.65rem;
		font-weight: var(--fw-medium);
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--c-accent);
	}

	.hero-headline {
		font-family: var(--font-display);
		font-size: var(--fs-hero);
		font-weight: var(--fw-extrabold);
		line-height: 0.95;
		letter-spacing: -0.04em;
		margin-bottom: var(--space-xl);
		color: var(--c-text);
		overflow: hidden;
	}

	.hero-word {
		display: inline-block;
		opacity: 0;
	}

	.hero-sub {
		font-size: var(--fs-md);
		color: var(--c-text-secondary);
		max-width: 460px;
		line-height: 1.75;
		margin-bottom: var(--space-2xl);
	}

	.hero-actions {
		display: flex;
		gap: var(--space-md);
		flex-wrap: wrap;
	}

	.hero-badges {
		display: flex;
		gap: var(--space-sm);
		flex-wrap: wrap;
		margin-top: var(--space-xl);
	}

	.hero-badge {
		padding: 0.3rem 0.75rem;
		background: rgba(0, 229, 255, 0.06);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-sm);
		font-size: 0.55rem;
		font-weight: var(--fw-medium);
		color: var(--c-text-muted);
		letter-spacing: 0.06em;
		text-transform: uppercase;
		opacity: 0;
	}

	/* Visual element */
	.hero-visual {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		aspect-ratio: 1;
		max-width: 440px;
		margin-left: auto;
		opacity: 0;
	}

	.visual-ring {
		position: absolute;
		border-radius: 50%;
	}

	.ring-outer {
		width: 100%;
		height: 100%;
		border: 1px dashed rgba(0, 229, 255, 0.1);
		animation: ring-rotate 40s linear infinite;
	}

	.ring-mid {
		width: 75%;
		height: 75%;
		border: 1px solid rgba(0, 229, 255, 0.07);
		animation: ring-rotate 25s linear infinite reverse;
	}

	.ring-inner {
		width: 50%;
		height: 50%;
		border: 1px dotted rgba(0, 229, 255, 0.12);
		animation: ring-rotate 18s linear infinite;
	}

	@keyframes ring-rotate {
		to { transform: rotate(360deg); }
	}

	.visual-core {
		width: 35%;
		height: 35%;
		animation: core-breathe 5s ease-in-out infinite;
	}

	.visual-core svg {
		width: 100%;
		height: 100%;
		filter: drop-shadow(0 0 30px rgba(0, 229, 255, 0.3));
	}

	@keyframes core-breathe {
		0%, 100% { transform: scale(1); filter: brightness(1); }
		50% { transform: scale(1.05); filter: brightness(1.1); }
	}

	.orbit-dot {
		position: absolute;
		width: 3px;
		height: 3px;
		background: var(--c-accent);
		border-radius: 50%;
		box-shadow: 0 0 12px var(--c-accent);
	}

	.dot-1 {
		top: 12%;
		left: 50%;
		animation: orbit-float 7s ease-in-out infinite;
	}

	.dot-2 {
		top: 65%;
		right: 10%;
		animation: orbit-float 9s ease-in-out infinite 2s;
	}

	.dot-3 {
		bottom: 15%;
		left: 22%;
		animation: orbit-float 8s ease-in-out infinite 4s;
	}

	@keyframes orbit-float {
		0%, 100% { opacity: 0.2; transform: translate(0, 0); }
		25% { opacity: 1; transform: translate(5px, -8px); }
		50% { opacity: 0.6; transform: translate(-3px, -15px); }
		75% { opacity: 0.8; transform: translate(8px, -5px); }
	}

	.hero-scroll-hint {
		position: absolute;
		bottom: var(--space-2xl);
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-sm);
		opacity: 0;
	}

	.scroll-text {
		font-size: 0.55rem;
		letter-spacing: 0.25em;
		text-transform: uppercase;
		color: var(--c-text-muted);
	}

	.scroll-line {
		width: 1px;
		height: 40px;
		background: linear-gradient(to bottom, var(--c-accent), transparent);
		animation: scroll-pulse 2.5s ease-in-out infinite;
	}

	@keyframes scroll-pulse {
		0%, 100% { opacity: 0.2; transform: scaleY(0.5); transform-origin: top; }
		50% { opacity: 0.8; transform: scaleY(1); }
	}

	@media (max-width: 768px) {
		.hero-content {
			grid-template-columns: 1fr;
			text-align: center;
			padding-block: var(--space-3xl);
		}

		.hero-eyebrow {
			justify-content: center;
		}

		.hero-sub {
			margin-inline: auto;
		}

		.hero-actions {
			justify-content: center;
		}

		.hero-badges {
			justify-content: center;
		}

		.hero-visual {
			max-width: 260px;
			margin-inline: auto;
			order: -1;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.ring-outer, .ring-mid, .ring-inner, .visual-core, .orbit-dot, .scroll-line {
			animation: none;
		}
		.orbit-dot { opacity: 0.4; }
		.scroll-line { opacity: 0.4; transform: none; }
		.hero-word, .hero-eyebrow, .hero-visual, .hero-scroll-hint {
			opacity: 1 !important;
		}
	}
</style>
