<script lang="ts">
	import { t, ta } from '$lib/i18n';
	import { reveal, parallax } from '$lib/actions/reveal';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import CTABanner from '$lib/components/CTABanner.svelte';
	import GridOverlay from '$lib/components/GridOverlay.svelte';
	import SectionDivider from '$lib/components/SectionDivider.svelte';
	import Marquee from '$lib/components/Marquee.svelte';

	const accentColors = ['var(--c-accent)', 'var(--c-green)', '#FFB800', '#A78BFA'];
</script>

<svelte:head>
	<title>Services — VoltWerk</title>
</svelte:head>

<!-- Hero -->
<section class="page-hero section">
	<div class="container hero-container">
		<GridOverlay />
		<div class="hero-inner" use:reveal={{ variant: 'slide-up', duration: 0.9 }}>
			<div class="hero-eyebrow">
				<span class="eyebrow-line"></span>
				<span class="eyebrow-text mono">{$t('services_page.hero_tag')}</span>
			</div>
			<h1 class="hero-headline">{$t('services_page.hero_headline')}</h1>
			<p class="hero-text">{$t('services_page.hero_text')}</p>
		</div>
		<div class="hero-metrics" use:reveal={{ variant: 'fade', delay: 0.3, duration: 0.8 }}>
			<div class="hero-metric">
				<span class="metric-val">4</span>
				<span class="metric-lbl mono">Core Disciplines</span>
			</div>
			<div class="hero-metric">
				<span class="metric-val">35+</span>
				<span class="metric-lbl mono">Projects Completed</span>
			</div>
			<div class="hero-metric">
				<span class="metric-val">100%</span>
				<span class="metric-lbl mono">Certification Rate</span>
			</div>
		</div>
	</div>
</section>

<!-- Service Details -->
<section class="section details-section">
	<div class="container">
		{#each $ta('services_page.details') as item, i}
			{@const detail = item as { title: string; text: string; specs: string[] }}
			<div
				class="detail-block"
				class:reversed={i % 2 !== 0}
				use:reveal={{ variant: i % 2 === 0 ? 'slide-left' : 'slide-right', duration: 1 }}
			>
				<div class="detail-visual">
					<div class="detail-specs">
						<span class="specs-label mono" style="color: {accentColors[i]}">Specifications</span>
						{#each detail.specs as spec}
							<div class="spec-item">
								<span class="spec-marker" style="background: {accentColors[i]}"></span>
								<span class="spec-text mono">{spec}</span>
							</div>
						{/each}
					</div>
					<div class="spec-footer">
						<span class="spec-count mono">{detail.specs.length} capabilities</span>
					</div>
				</div>
				<div class="detail-content">
					<span class="detail-number mono" style="color: {accentColors[i]}">{String(i + 1).padStart(2, '0')}</span>
					<h2 class="detail-title">{detail.title}</h2>
					<p class="detail-text">{detail.text}</p>
					<a href="/contact" class="detail-link" style="color: {accentColors[i]}">
						Discuss this service
						<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
							<line x1="5" y1="12" x2="19" y2="12" />
							<polyline points="12 5 19 12 12 19" />
						</svg>
					</a>
				</div>
			</div>
		{/each}
	</div>
</section>

<Marquee items={['SiC MOSFETs', 'GaN HEMTs', 'ASIL-D', 'ISO 26262', 'FOC', 'MPC', 'EtherCAT', 'PROFINET', 'FEA', 'CFD', 'SPICE']} speed={45} />

<!-- Technology Stack -->
<section class="section tools-section">
	<div class="container">
		<SectionHeading tag={$t('services_page.tools_tag')} headline={$t('services_page.tools_headline')} align="center" />
		<div class="tools-grid" use:reveal={{ variant: 'scale', children: true, stagger: 0.05, duration: 0.5 }}>
			{#each $ta('services_page.tools') as tool}
				{@const t = tool as { name: string; category: string }}
				<div class="tool-card">
					<span class="tool-name">{t.name}</span>
					<span class="tool-category mono">{t.category}</span>
				</div>
			{/each}
		</div>
	</div>
</section>

<SectionDivider variant="dots" />

<!-- Process -->
<section class="section process-section">
	<div class="container process-container">
		<GridOverlay />
		<div class="process-inner">
			<SectionHeading tag={$t('services_page.process_tag')} headline={$t('services_page.process_headline')} align="center" />
			<div class="process-grid" use:reveal={{ variant: 'slide-up', children: true, stagger: 0.12, duration: 0.8 }}>
				{#each $ta('services_page.process') as item, i}
					{@const step = item as { step: string; title: string; desc: string; detail: string }}
					<div class="process-card">
						<div class="process-step mono">{step.step}</div>
						<div class="process-line"></div>
						<h3 class="process-title">{step.title}</h3>
						<p class="process-desc">{step.desc}</p>
						<span class="process-detail mono">{step.detail}</span>
						{#if i < 3}
							<div class="process-connector" aria-hidden="true">
								<svg width="24" height="12" viewBox="0 0 24 12" fill="none">
									<path d="M0 6 H20 M16 2 L22 6 L16 10" stroke="var(--c-text-dim)" stroke-width="1" />
								</svg>
							</div>
						{/if}
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<CTABanner />

<style>
	.page-hero {
		text-align: center;
		padding-top: var(--space-6xl);
		padding-bottom: var(--space-4xl);
		background: linear-gradient(180deg, var(--c-surface) 0%, var(--c-base) 100%);
	}

	.hero-container {
		position: relative;
	}

	.hero-inner {
		position: relative;
		z-index: 1;
	}

	.hero-eyebrow {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-md);
		margin-bottom: var(--space-xl);
	}

	.eyebrow-line {
		width: 24px;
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
		font-weight: var(--fw-extrabold);
		font-size: var(--fs-5xl);
		letter-spacing: -0.04em;
		max-width: 700px;
		margin-inline: auto;
		margin-bottom: var(--space-lg);
	}

	.hero-text {
		color: var(--c-text-secondary);
		font-size: var(--fs-md);
		max-width: 540px;
		margin-inline: auto;
		line-height: 1.75;
	}

	.hero-metrics {
		display: flex;
		justify-content: center;
		gap: var(--space-3xl);
		margin-top: var(--space-2xl);
		padding-top: var(--space-2xl);
		border-top: 1px solid var(--c-border);
		position: relative;
		z-index: 1;
	}

	.hero-metric {
		text-align: center;
	}

	.metric-val {
		display: block;
		font-family: var(--font-display);
		font-size: var(--fs-3xl);
		font-weight: var(--fw-extrabold);
		color: var(--c-accent);
		letter-spacing: -0.03em;
		line-height: 1;
	}

	.metric-lbl {
		display: block;
		font-size: 0.55rem;
		color: var(--c-text-muted);
		text-transform: uppercase;
		letter-spacing: 0.1em;
		margin-top: var(--space-xs);
	}

	/* Detail blocks */
	.details-section {
		background: var(--c-base);
	}

	.detail-block {
		display: grid;
		grid-template-columns: 0.9fr 1.1fr;
		gap: var(--space-3xl);
		align-items: start;
		padding-bottom: var(--space-5xl);
	}

	.detail-block:last-child {
		padding-bottom: 0;
	}

	.detail-block.reversed {
		direction: rtl;
	}

	.detail-block.reversed > * {
		direction: ltr;
	}

	.detail-visual {
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
		background: var(--c-surface);
		overflow: hidden;
	}

	.detail-specs {
		padding: var(--space-lg);
	}

	.specs-label {
		display: block;
		font-size: 0.55rem;
		font-weight: var(--fw-semibold);
		letter-spacing: 0.2em;
		text-transform: uppercase;
		margin-bottom: var(--space-md);
	}

	.spec-item {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		padding: var(--space-sm) 0;
		border-bottom: 1px solid var(--c-border);
	}

	.spec-item:last-child {
		border-bottom: none;
	}

	.spec-marker {
		width: 4px;
		height: 4px;
		border-radius: 50%;
		flex-shrink: 0;
	}

	.spec-text {
		font-size: 0.75rem;
		color: var(--c-text-secondary);
		letter-spacing: 0.02em;
	}

	.spec-footer {
		padding: var(--space-sm) var(--space-lg);
		border-top: 1px solid var(--c-border);
		background: rgba(0, 229, 255, 0.02);
	}

	.spec-count {
		font-size: 0.55rem;
		color: var(--c-text-dim);
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.detail-number {
		font-size: var(--fs-5xl);
		font-weight: var(--fw-extrabold);
		opacity: 0.2;
		line-height: 1;
		display: block;
		margin-bottom: var(--space-md);
	}

	.detail-title {
		font-family: var(--font-display);
		font-weight: var(--fw-bold);
		margin-bottom: var(--space-md);
	}

	.detail-text {
		color: var(--c-text-secondary);
		line-height: 1.8;
		margin-bottom: var(--space-lg);
	}

	.detail-link {
		display: inline-flex;
		align-items: center;
		gap: var(--space-sm);
		font-family: var(--font-heading);
		font-size: var(--fs-sm);
		font-weight: var(--fw-medium);
		transition: gap 0.3s var(--ease-out-expo);
	}

	.detail-link:hover {
		gap: var(--space-md);
	}

	.detail-link svg {
		transition: transform 0.3s var(--ease-out-expo);
	}

	.detail-link:hover svg {
		transform: translateX(4px);
	}

	/* Tools */
	.tools-section {
		background: var(--c-surface);
	}

	.tools-grid {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		gap: var(--space-sm);
	}

	.tool-card {
		padding: var(--space-md);
		background: var(--c-base);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
		text-align: center;
		transition: border-color 0.3s ease, transform 0.3s var(--ease-out-expo);
	}

	.tool-card:hover {
		border-color: var(--c-border-strong);
		transform: translateY(-2px);
	}

	.tool-name {
		display: block;
		font-family: var(--font-heading);
		font-size: var(--fs-sm);
		font-weight: var(--fw-semibold);
		margin-bottom: 2px;
	}

	.tool-category {
		font-size: 0.55rem;
		color: var(--c-text-muted);
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	/* Process */
	.process-section {
		background: linear-gradient(180deg, var(--c-base) 0%, var(--c-surface) 100%);
	}

	.process-container {
		position: relative;
	}

	.process-inner {
		position: relative;
		z-index: 1;
	}

	.process-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: var(--space-md);
	}

	.process-card {
		padding: var(--space-xl) var(--space-lg);
		position: relative;
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
	}

	.process-step {
		font-size: var(--fs-3xl);
		font-weight: var(--fw-bold);
		color: var(--c-accent);
		margin-bottom: var(--space-sm);
		line-height: 1;
	}

	.process-line {
		width: 20px;
		height: 1px;
		background: var(--c-accent-dim);
		margin-bottom: var(--space-lg);
	}

	.process-title {
		font-size: var(--fs-lg);
		font-weight: var(--fw-semibold);
		margin-bottom: var(--space-sm);
	}

	.process-desc {
		font-size: var(--fs-sm);
		color: var(--c-text-secondary);
		line-height: 1.65;
		margin-bottom: var(--space-md);
	}

	.process-detail {
		font-size: 0.6rem;
		color: var(--c-text-dim);
		letter-spacing: 0.03em;
		line-height: 1.5;
	}

	.process-connector {
		position: absolute;
		right: -18px;
		top: 50%;
		transform: translateY(-50%);
		z-index: 1;
	}

	@media (max-width: 1024px) {
		.process-grid {
			grid-template-columns: repeat(2, 1fr);
		}

		.process-connector {
			display: none;
		}

		.tools-grid {
			grid-template-columns: repeat(4, 1fr);
		}
	}

	@media (max-width: 768px) {
		.hero-headline {
			font-size: var(--fs-3xl);
		}

		.hero-metrics {
			flex-direction: column;
			gap: var(--space-lg);
			align-items: center;
		}

		.detail-block,
		.detail-block.reversed {
			grid-template-columns: 1fr;
			direction: ltr;
			gap: var(--space-xl);
		}

		.tools-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	@media (max-width: 480px) {
		.process-grid {
			grid-template-columns: 1fr;
		}

		.tools-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}
</style>
