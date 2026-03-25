<script lang="ts">
	import { t, ta } from '$lib/i18n';
	import { reveal, parallax, countUp } from '$lib/actions/reveal';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import CTABanner from '$lib/components/CTABanner.svelte';
	import GridOverlay from '$lib/components/GridOverlay.svelte';
	import SectionDivider from '$lib/components/SectionDivider.svelte';
	import Marquee from '$lib/components/Marquee.svelte';
</script>

<svelte:head>
	<title>About — VoltWerk</title>
</svelte:head>

<!-- Hero -->
<section class="page-hero section">
	<div class="container hero-container">
		<GridOverlay />
		<div class="hero-inner" use:reveal={{ variant: 'slide-up', duration: 0.9 }}>
			<div class="hero-eyebrow">
				<span class="eyebrow-line"></span>
				<span class="eyebrow-text mono">{$t('about_page.hero_tag')}</span>
			</div>
			<h1 class="hero-headline">{$t('about_page.hero_headline')}</h1>
			<p class="hero-text">{$t('about_page.hero_text')}</p>
		</div>
		<div class="hero-stats" use:reveal={{ variant: 'fade', delay: 0.4, duration: 0.8 }}>
			{#each $ta('about_page.hero_stats') as stat}
				{@const s = stat as { value: string; label: string }}
				<div class="hero-stat-item">
					<span class="hero-stat-value" use:countUp={{ duration: 1.5 }}>{s.value}</span>
					<span class="hero-stat-label mono">{s.label}</span>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Mission & Vision -->
<section class="section mission">
	<div class="container mission-grid">
		<div class="mission-block" use:reveal={{ variant: 'slide-left', duration: 0.9 }}>
			<span class="mission-label mono">{$t('about_page.mission_label')}</span>
			<blockquote class="mission-quote">{$t('about_page.mission')}</blockquote>
		</div>
		<div class="mission-block" use:reveal={{ variant: 'slide-right', duration: 0.9, delay: 0.1 }}>
			<span class="mission-label mono">{$t('about_page.vision_label')}</span>
			<blockquote class="mission-quote">{$t('about_page.vision')}</blockquote>
		</div>
	</div>
</section>

<!-- Timeline -->
<section class="section timeline-section">
	<div class="container">
		<SectionHeading tag={$t('about_page.timeline_tag')} headline={$t('about_page.timeline_headline')} align="center" />
		<div class="timeline">
			{#each $ta('about_page.timeline') as item, i}
				{@const milestone = item as { year: string; title: string; desc: string }}
				<div
					class="timeline-item"
					class:right={i % 2 !== 0}
					use:reveal={{ variant: i % 2 === 0 ? 'slide-left' : 'slide-right', duration: 0.8 }}
				>
					<div class="timeline-dot"></div>
					<div class="timeline-card">
						<span class="timeline-year mono">{milestone.year}</span>
						<h3 class="timeline-title">{milestone.title}</h3>
						<p class="timeline-desc">{milestone.desc}</p>
					</div>
				</div>
			{/each}
			<div class="timeline-line" aria-hidden="true"></div>
		</div>
	</div>
</section>

<SectionDivider variant="dots" />

<!-- Partners / Ecosystem -->
<section class="section partners-section">
	<div class="container">
		<SectionHeading tag={$t('about_page.partners_tag')} headline={$t('about_page.partners_headline')} align="center" />
		<div class="partners-grid" use:reveal={{ variant: 'scale', children: true, stagger: 0.06, duration: 0.6 }}>
			{#each $ta('about_page.partners') as partner}
				<div class="partner-card">
					<span class="partner-name mono">{partner}</span>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Team -->
<section class="section team-section">
	<div class="container">
		<SectionHeading tag={$t('about_page.team_tag')} headline={$t('about_page.team_headline')} align="center" />
		<div class="team-grid" use:reveal={{ variant: 'slide-up', children: true, stagger: 0.1, duration: 0.8 }}>
			{#each $ta('about_page.team') as member, i}
				{@const person = member as { name: string; role: string; bio: string }}
				<div class="team-card">
					<div class="team-card-header">
						<div class="team-avatar">
							<span class="avatar-initials">
								{person.name.split(' ').map((n: string) => n[0]).join('')}
							</span>
						</div>
						<span class="team-index mono">{String(i + 1).padStart(2, '0')}</span>
					</div>
					<h4 class="team-name">{person.name}</h4>
					<span class="team-role mono">{person.role}</span>
					<div class="team-divider"></div>
					<p class="team-bio">{person.bio}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<Marquee items={['Precision', 'Innovation', 'Reliability', 'Sustainability', 'Excellence', 'Partnership', 'Engineering', 'Quality']} speed={45} />

<!-- Values -->
<section class="section values-section">
	<div class="container values-container">
		<GridOverlay />
		<div class="values-inner">
			<SectionHeading tag={$t('about_page.values_tag')} headline={$t('about_page.values_headline')} align="center" />
			<div class="values-grid" use:reveal={{ variant: 'scale', children: true, stagger: 0.12, duration: 0.7 }}>
				{#each $ta('about_page.values') as value, i}
					{@const v = value as { title: string; desc: string }}
					<div class="value-card">
						<span class="value-number mono">{String(i + 1).padStart(2, '0')}</span>
						<h3 class="value-title">{v.title}</h3>
						<div class="value-rule"></div>
						<p class="value-desc">{v.desc}</p>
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
		max-width: 640px;
		margin-inline: auto;
		line-height: 1.75;
	}

	.hero-stats {
		display: flex;
		justify-content: center;
		gap: var(--space-3xl);
		margin-top: var(--space-3xl);
		padding-top: var(--space-2xl);
		border-top: 1px solid var(--c-border);
		position: relative;
		z-index: 1;
	}

	.hero-stat-item {
		text-align: center;
	}

	.hero-stat-value {
		display: block;
		font-family: var(--font-display);
		font-size: var(--fs-4xl);
		font-weight: var(--fw-extrabold);
		color: var(--c-text);
		letter-spacing: -0.04em;
		line-height: 1;
	}

	.hero-stat-label {
		display: block;
		font-size: 0.55rem;
		color: var(--c-text-muted);
		text-transform: uppercase;
		letter-spacing: 0.12em;
		margin-top: var(--space-xs);
	}

	/* Mission */
	.mission {
		background: var(--c-base);
	}

	.mission-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--space-md);
	}

	.mission-block {
		padding: var(--space-2xl);
		background: var(--c-surface);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
	}

	.mission-label {
		display: block;
		font-size: 0.6rem;
		font-weight: var(--fw-semibold);
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--c-accent);
		margin-bottom: var(--space-lg);
	}

	.mission-quote {
		font-family: var(--font-heading);
		font-size: var(--fs-md);
		font-weight: var(--fw-medium);
		line-height: 1.7;
		color: var(--c-text);
		border-left: 2px solid var(--c-accent-dim);
		padding-left: var(--space-lg);
	}

	/* Timeline */
	.timeline-section {
		background: linear-gradient(180deg, var(--c-base) 0%, var(--c-surface) 100%);
	}

	.timeline {
		position: relative;
		max-width: 900px;
		margin-inline: auto;
		padding-block: var(--space-xl);
	}

	.timeline-line {
		position: absolute;
		left: 50%;
		top: 0;
		bottom: 0;
		width: 1px;
		background: linear-gradient(to bottom, transparent, var(--c-border-strong), transparent);
		transform: translateX(-50%);
	}

	.timeline-item {
		display: flex;
		justify-content: flex-start;
		padding-bottom: var(--space-lg);
		position: relative;
		padding-right: calc(50% + 2rem);
	}

	.timeline-item.right {
		justify-content: flex-end;
		padding-right: 0;
		padding-left: calc(50% + 2rem);
	}

	.timeline-dot {
		position: absolute;
		left: 50%;
		top: 1.5rem;
		width: 8px;
		height: 8px;
		background: var(--c-accent);
		border-radius: 50%;
		transform: translateX(-50%);
		box-shadow: 0 0 16px var(--c-accent-glow);
		z-index: 1;
	}

	.timeline-card {
		padding: var(--space-lg);
		width: 100%;
		background: var(--c-surface);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
	}

	.timeline-year {
		font-size: 0.6rem;
		font-weight: var(--fw-bold);
		color: var(--c-accent);
		letter-spacing: 0.15em;
	}

	.timeline-title {
		font-size: var(--fs-base);
		font-weight: var(--fw-semibold);
		margin-top: var(--space-xs);
		margin-bottom: var(--space-xs);
	}

	.timeline-desc {
		font-size: var(--fs-sm);
		color: var(--c-text-secondary);
		line-height: 1.65;
	}

	/* Partners */
	.partners-section {
		background: var(--c-surface);
	}

	.partners-grid {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		gap: var(--space-sm);
	}

	.partner-card {
		padding: var(--space-lg) var(--space-md);
		background: var(--c-base);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
		transition: border-color 0.3s ease, background 0.3s ease;
		min-height: 72px;
	}

	.partner-card:hover {
		border-color: var(--c-border-strong);
		background: var(--c-surface-raised);
	}

	.partner-name {
		font-size: 0.65rem;
		font-weight: var(--fw-medium);
		letter-spacing: 0.04em;
		color: var(--c-text-muted);
		transition: color 0.3s ease;
	}

	.partner-card:hover .partner-name {
		color: var(--c-text);
	}

	/* Team */
	.team-section {
		background: linear-gradient(180deg, var(--c-surface) 0%, var(--c-base) 100%);
	}

	.team-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: var(--space-md);
	}

	.team-card {
		padding: var(--space-xl);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
		background: var(--c-surface);
		transition: transform 0.4s var(--ease-out-expo), box-shadow 0.5s ease, border-color 0.3s ease;
	}

	.team-card:hover {
		transform: translateY(-4px);
		box-shadow: 0 16px 48px rgba(0, 0, 0, 0.3);
		border-color: var(--c-border-strong);
	}

	.team-card-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		margin-bottom: var(--space-md);
	}

	.team-avatar {
		width: 48px;
		height: 48px;
		border-radius: 50%;
		background: linear-gradient(135deg, var(--c-accent-dim), rgba(0, 229, 255, 0.2));
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.avatar-initials {
		font-family: var(--font-display);
		font-size: var(--fs-sm);
		font-weight: var(--fw-bold);
		color: var(--c-base);
	}

	.team-index {
		font-size: 0.55rem;
		color: var(--c-text-dim);
		letter-spacing: 0.1em;
	}

	.team-name {
		font-size: var(--fs-base);
		font-weight: var(--fw-semibold);
		margin-bottom: var(--space-xs);
	}

	.team-role {
		display: block;
		font-size: 0.6rem;
		color: var(--c-accent);
		text-transform: uppercase;
		letter-spacing: 0.1em;
		font-weight: var(--fw-medium);
	}

	.team-divider {
		width: 20px;
		height: 1px;
		background: var(--c-border-strong);
		margin-block: var(--space-md);
	}

	.team-bio {
		font-size: var(--fs-sm);
		color: var(--c-text-secondary);
		line-height: 1.6;
	}

	/* Values */
	.values-section {
		background: var(--c-base);
	}

	.values-container {
		position: relative;
	}

	.values-inner {
		position: relative;
		z-index: 1;
	}

	.values-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: var(--space-md);
	}

	.value-card {
		padding: var(--space-xl) var(--space-lg);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
		transition: border-color 0.3s ease;
	}

	.value-card:hover {
		border-color: var(--c-border-strong);
	}

	.value-number {
		font-size: 0.6rem;
		font-weight: var(--fw-semibold);
		color: var(--c-accent);
		letter-spacing: 0.1em;
		display: block;
		margin-bottom: var(--space-md);
	}

	.value-title {
		font-size: var(--fs-lg);
		font-weight: var(--fw-semibold);
		margin-bottom: var(--space-sm);
	}

	.value-rule {
		width: 20px;
		height: 1px;
		background: var(--c-accent-dim);
		margin-bottom: var(--space-md);
	}

	.value-desc {
		font-size: var(--fs-sm);
		color: var(--c-text-secondary);
		line-height: 1.65;
	}

	@media (max-width: 1024px) {
		.team-grid {
			grid-template-columns: repeat(2, 1fr);
		}
		.values-grid {
			grid-template-columns: repeat(2, 1fr);
		}
		.partners-grid {
			grid-template-columns: repeat(4, 1fr);
		}
	}

	@media (max-width: 768px) {
		.mission-grid {
			grid-template-columns: 1fr;
		}

		.hero-headline {
			font-size: var(--fs-3xl);
		}

		.hero-stats {
			flex-direction: column;
			gap: var(--space-lg);
			align-items: center;
		}

		.timeline-item,
		.timeline-item.right {
			padding-left: 2.5rem;
			padding-right: 0;
			justify-content: flex-start;
		}

		.timeline-line {
			left: 0;
		}

		.timeline-dot {
			left: 0;
		}

		.partners-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	@media (max-width: 480px) {
		.team-grid,
		.values-grid {
			grid-template-columns: 1fr;
		}
		.partners-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}
</style>
