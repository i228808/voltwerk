<script lang="ts">
	import { t, ta } from '$lib/i18n';
	import { reveal, parallax, countUp } from '$lib/actions/reveal';
	import Hero from '$lib/components/Hero.svelte';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import ServiceCard from '$lib/components/ServiceCard.svelte';
	import TrustBar from '$lib/components/TrustBar.svelte';
	import CTABanner from '$lib/components/CTABanner.svelte';
	import StatsBar from '$lib/components/StatsBar.svelte';
	import Marquee from '$lib/components/Marquee.svelte';
	import ProjectCard from '$lib/components/ProjectCard.svelte';
	import DifferentiatorCard from '$lib/components/DifferentiatorCard.svelte';
	import InsightCard from '$lib/components/InsightCard.svelte';
	import GridOverlay from '$lib/components/GridOverlay.svelte';
	import SectionDivider from '$lib/components/SectionDivider.svelte';

	const industryGradients = [
		'linear-gradient(145deg, #060f1f 0%, #0a1e3d 100%)',
		'linear-gradient(145deg, #060f0a 0%, #0a2e14 100%)',
		'linear-gradient(145deg, #120f06 0%, #2e250a 100%)',
		'linear-gradient(145deg, #0f0614 0%, #200a38 100%)'
	];

	const industryIcons = ['⚡', '🔋', '⚙️', '🛰️'];
</script>

<svelte:head>
	<title>VoltWerk — Precision Power Electronics</title>
</svelte:head>

<Hero />

<!-- Stats Bar -->
<StatsBar />

<!-- About Teaser -->
<section class="section about-teaser">
	<div class="container about-teaser-container">
		<GridOverlay />
		<div class="about-grid">
			<div class="about-text" use:reveal={{ variant: 'slide-left', duration: 1 }}>
				<SectionHeading tag={$t('about_teaser.tag')} headline={$t('about_teaser.headline')} />
				<p class="about-desc">{$t('about_teaser.text')}</p>
				<a href="/about" class="btn btn-outline">{$t('about_teaser.cta')}</a>
			</div>
			<div class="about-visual" use:reveal={{ variant: 'slide-right', duration: 1, delay: 0.15 }} aria-hidden="true">
				<div class="stat-grid">
					<div class="stat-item">
						<span class="stat-value" use:countUp={{ suffix: '%' }}>98.5</span>
						<span class="stat-label mono">Peak Efficiency</span>
					</div>
					<div class="stat-item">
						<span class="stat-value" use:countUp={{ suffix: 'V' }}>800</span>
						<span class="stat-label mono">Architecture</span>
					</div>
					<div class="stat-item">
						<span class="stat-value-text">ASIL-D</span>
						<span class="stat-label mono">Safety Rating</span>
					</div>
					<div class="stat-item">
						<span class="stat-value-text">SiC / GaN</span>
						<span class="stat-label mono">Semiconductors</span>
					</div>
				</div>
				<div class="stat-bg-glow" use:parallax={{ speed: -20 }}></div>
			</div>
		</div>
	</div>
</section>

<!-- Core Services -->
<section class="section services-strip">
	<div class="container">
		<SectionHeading tag={$t('services_section.tag')} headline={$t('services_section.headline')} align="center" />
		<div class="services-grid" use:reveal={{ variant: 'slide-up', children: true, stagger: 0.1, duration: 0.7 }}>
			{#each $ta('services_section.items') as item, i}
				<ServiceCard
					title={(item as {title: string}).title}
					desc={(item as {desc: string}).desc}
					index={i}
				/>
			{/each}
		</div>
		<div class="services-cta" use:reveal={{ variant: 'fade', delay: 0.4 }}>
			<a href="/services" class="btn btn-outline">View All Services</a>
		</div>
	</div>
</section>

<Marquee items={$ta('marquee.items') as string[]} speed={50} />

<!-- Featured Projects -->
<section class="section projects-section">
	<div class="container">
		<div class="projects-header">
			<SectionHeading tag={$t('projects.tag')} headline={$t('projects.headline')} />
		</div>
		<div class="projects-grid" use:reveal={{ variant: 'slide-up', children: true, stagger: 0.1, duration: 0.8 }}>
			{#each $ta('projects.items') as item, i}
				{@const project = item as { title: string; client: string; category: string; desc: string; stats: string[] }}
				<ProjectCard
					title={project.title}
					client={project.client}
					category={project.category}
					desc={project.desc}
					stats={project.stats}
					index={i}
				/>
			{/each}
		</div>
	</div>
</section>

<SectionDivider variant="dots" />

<!-- Why VoltWerk -->
<section class="section diff-section">
	<div class="container diff-container">
		<GridOverlay />
		<div class="diff-inner">
			<SectionHeading tag={$t('differentiators.tag')} headline={$t('differentiators.headline')} />
			<div class="diff-list" use:reveal={{ variant: 'slide-up', children: true, stagger: 0.12, duration: 0.8 }}>
				{#each $ta('differentiators.items') as item, i}
					{@const diff = item as { title: string; desc: string; metric: string; metric_label: string }}
					<DifferentiatorCard
						title={diff.title}
						desc={diff.desc}
						metric={diff.metric}
						metric_label={diff.metric_label}
						index={i}
					/>
				{/each}
			</div>
		</div>
	</div>
</section>

<!-- Industries -->
<section class="section industries">
	<div class="container">
		<SectionHeading tag={$t('industries.tag')} headline={$t('industries.headline')} align="center" />
		<div class="industry-grid" use:reveal={{ variant: 'slide-up', children: true, stagger: 0.1, duration: 0.9 }}>
			{#each $ta('industries.items') as item, i}
				{@const ind = item as {title: string; desc: string; projects: string; icon_label: string}}
				<div class="industry-card" style="background: {industryGradients[i]}">
					<div class="industry-top">
						<span class="industry-number mono">{String(i + 1).padStart(2, '0')}</span>
						<span class="industry-badge mono">{ind.icon_label}</span>
					</div>
					<h3 class="industry-title">{ind.title}</h3>
					<p class="industry-desc">{ind.desc}</p>
					<div class="industry-footer">
						<span class="industry-stat mono">{ind.projects} Projects</span>
						<div class="industry-line"></div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<TrustBar />

<Marquee items={$ta('marquee.items') as string[]} speed={60} reverse />

<!-- Latest Insights -->
<section class="section insights-section">
	<div class="container">
		<div class="insights-header">
			<SectionHeading tag={$t('insights.tag')} headline={$t('insights.headline')} />
			<a href="/documents" class="btn btn-outline">View All Resources</a>
		</div>
		<div class="insights-grid" use:reveal={{ variant: 'slide-up', children: true, stagger: 0.1, duration: 0.8 }}>
			{#each $ta('insights.items') as item}
				{@const insight = item as { title: string; category: string; date: string; read_time: string; excerpt: string }}
				<InsightCard {...insight} />
			{/each}
		</div>
	</div>
</section>

<CTABanner />

<style>
	/* About Teaser */
	.about-teaser {
		background: linear-gradient(180deg, var(--c-base) 0%, var(--c-surface) 100%);
		overflow: hidden;
	}

	.about-teaser-container {
		position: relative;
	}

	.about-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--space-4xl);
		align-items: center;
		position: relative;
		z-index: 1;
	}

	.about-desc {
		color: var(--c-text-secondary);
		line-height: 1.8;
		margin-bottom: var(--space-2xl);
		max-width: 480px;
	}

	.about-visual {
		position: relative;
	}

	.stat-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1px;
		background: var(--c-border);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
		overflow: hidden;
		position: relative;
		z-index: 1;
	}

	.stat-item {
		background: var(--c-surface);
		padding: var(--space-xl);
		text-align: center;
	}

	.stat-value {
		display: block;
		font-family: var(--font-display);
		font-size: var(--fs-3xl);
		font-weight: var(--fw-extrabold);
		color: var(--c-accent);
		letter-spacing: -0.03em;
		line-height: 1;
		margin-bottom: var(--space-sm);
	}

	.stat-value-text {
		display: block;
		font-family: var(--font-display);
		font-size: var(--fs-xl);
		font-weight: var(--fw-bold);
		color: var(--c-text);
		letter-spacing: -0.02em;
		line-height: 1;
		margin-bottom: var(--space-sm);
	}

	.stat-label {
		display: block;
		font-size: 0.6rem;
		color: var(--c-text-muted);
		text-transform: uppercase;
		letter-spacing: 0.12em;
	}

	.stat-bg-glow {
		position: absolute;
		top: -30%;
		right: -20%;
		width: 250px;
		height: 250px;
		background: radial-gradient(circle, rgba(0, 229, 255, 0.08) 0%, transparent 70%);
		pointer-events: none;
		z-index: 0;
	}

	/* Services */
	.services-strip {
		background: var(--c-surface);
	}

	.services-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: var(--space-md);
	}

	.services-cta {
		text-align: center;
		margin-top: var(--space-2xl);
	}

	/* Projects */
	.projects-section {
		background: linear-gradient(180deg, var(--c-base) 0%, var(--c-surface) 50%, var(--c-base) 100%);
	}

	.projects-header {
		margin-bottom: var(--space-3xl);
	}

	.projects-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: var(--space-md);
	}

	/* Differentiators */
	.diff-section {
		background: var(--c-base);
	}

	.diff-container {
		position: relative;
	}

	.diff-inner {
		position: relative;
		z-index: 1;
	}

	.diff-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		margin-top: var(--space-3xl);
	}

	/* Industries */
	.industries {
		background: linear-gradient(180deg, var(--c-base) 0%, var(--c-surface) 100%);
	}

	.industry-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: var(--space-md);
	}

	.industry-card {
		padding: var(--space-xl) var(--space-lg);
		position: relative;
		overflow: hidden;
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
		transition: transform 0.4s var(--ease-out-expo), box-shadow 0.5s ease, border-color 0.4s ease;
		display: flex;
		flex-direction: column;
	}

	.industry-card:hover {
		transform: translateY(-6px);
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
		border-color: var(--c-border-strong);
	}

	.industry-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: var(--space-lg);
	}

	.industry-number {
		font-size: 0.6rem;
		font-weight: var(--fw-semibold);
		color: var(--c-text-dim);
		letter-spacing: 0.1em;
	}

	.industry-badge {
		font-size: 0.5rem;
		font-weight: var(--fw-semibold);
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--c-text-muted);
		padding: 0.15rem 0.5rem;
		border: 1px solid var(--c-border);
		border-radius: var(--radius-sm);
	}

	.industry-title {
		font-size: var(--fs-lg);
		font-weight: var(--fw-semibold);
		margin-bottom: var(--space-sm);
	}

	.industry-desc {
		font-size: var(--fs-sm);
		color: var(--c-text-secondary);
		line-height: 1.65;
		flex: 1;
	}

	.industry-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: var(--space-xl);
	}

	.industry-stat {
		font-size: 0.6rem;
		color: var(--c-accent);
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.industry-line {
		width: 20px;
		height: 1px;
		background: var(--c-accent-dim);
		transition: width 0.5s var(--ease-out-expo), background 0.3s ease;
	}

	.industry-card:hover .industry-line {
		width: 48px;
		background: var(--c-accent);
	}

	/* Insights */
	.insights-section {
		background: var(--c-surface);
	}

	.insights-header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		margin-bottom: var(--space-3xl);
		gap: var(--space-lg);
	}

	.insights-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: var(--space-md);
	}

	@media (max-width: 1024px) {
		.services-grid,
		.industry-grid,
		.insights-grid {
			grid-template-columns: repeat(2, 1fr);
		}

		.projects-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 768px) {
		.about-grid {
			grid-template-columns: 1fr;
			gap: var(--space-2xl);
		}

		.insights-header {
			flex-direction: column;
			align-items: flex-start;
		}
	}

	@media (max-width: 480px) {
		.services-grid,
		.industry-grid,
		.insights-grid,
		.projects-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
