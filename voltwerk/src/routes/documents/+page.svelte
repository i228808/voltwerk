<script lang="ts">
	import { t } from '$lib/i18n';
	import { reveal, countUp } from '$lib/actions/reveal';
	import DocumentCard from '$lib/components/DocumentCard.svelte';
	import GridOverlay from '$lib/components/GridOverlay.svelte';
	import SectionDivider from '$lib/components/SectionDivider.svelte';

	const allDocuments = [
		{ title: 'VW-INV-800 SiC Traction Inverter — Product Datasheet', category: 'datasheets', date: '2025-03-01', size: '2.4 MB' },
		{ title: 'GaN Power Module PM-200 — Product Datasheet', category: 'datasheets', date: '2025-02-10', size: '1.8 MB' },
		{ title: 'Bidirectional DC-DC Converter BDC-400 — Product Datasheet', category: 'datasheets', date: '2025-01-20', size: '2.1 MB' },
		{ title: 'Motor Controller MCU-400 — Product Datasheet', category: 'datasheets', date: '2024-12-15', size: '1.9 MB' },
		{ title: 'Gate Driver Module GDM-100 — Product Datasheet', category: 'datasheets', date: '2024-11-08', size: '1.4 MB' },
		{ title: 'Servo Drive SD-6AX — Product Datasheet', category: 'datasheets', date: '2024-10-30', size: '2.2 MB' },
		{ title: 'Battery Management System BMS-96 — Product Datasheet', category: 'datasheets', date: '2024-09-22', size: '1.7 MB' },
		{ title: 'Current Sensor Module CSM-500 — Product Datasheet', category: 'datasheets', date: '2024-08-15', size: '0.9 MB' },

		{ title: 'Why SiC MOSFETs Are Winning the 800V EV Race', category: 'whitepapers', date: '2025-03-10', size: '4.1 MB' },
		{ title: 'High-Efficiency Motor Drive Architecture for Next-Gen EVs', category: 'whitepapers', date: '2025-01-15', size: '3.8 MB' },
		{ title: 'Thermal Management in High-Power EV Inverters', category: 'whitepapers', date: '2024-11-20', size: '3.5 MB' },
		{ title: 'EMC Pre-Compliance Testing Procedures for Automotive', category: 'whitepapers', date: '2024-09-18', size: '2.8 MB' },
		{ title: 'Model-Predictive Control for High-Speed PMSM Drives', category: 'whitepapers', date: '2024-07-22', size: '5.2 MB' },
		{ title: 'Functional Safety in Power Electronics — ASIL-D Guide', category: 'whitepapers', date: '2024-05-10', size: '4.5 MB' },

		{ title: 'ISO 26262 ASIL-D Functional Safety Certificate', category: 'certifications', date: '2024-09-05', size: '1.2 MB' },
		{ title: 'IATF 16949 Quality Management Certificate', category: 'certifications', date: '2024-06-15', size: '0.9 MB' },
		{ title: 'CE Declaration of Conformity — Power Modules', category: 'certifications', date: '2025-03-01', size: '0.5 MB' },
		{ title: 'UL 508C Industrial Control Equipment Listing', category: 'certifications', date: '2024-04-20', size: '0.7 MB' },
		{ title: 'IEC 61508 SIL 3 Certificate — Servo Drives', category: 'certifications', date: '2024-03-12', size: '0.8 MB' },
		{ title: 'ISO 14001 Environmental Management Certificate', category: 'certifications', date: '2024-01-30', size: '0.6 MB' },

		{ title: 'VW-INV-800 Inverter — Installation & Commissioning Manual', category: 'manuals', date: '2025-02-20', size: '8.7 MB' },
		{ title: 'Motor Controller MCU-400 — User Manual', category: 'manuals', date: '2024-12-01', size: '6.4 MB' },
		{ title: 'Industrial PLC Integration Guide — EtherCAT & PROFINET', category: 'manuals', date: '2025-01-08', size: '5.3 MB' },
		{ title: 'BMS-96 Battery Management System — Setup Manual', category: 'manuals', date: '2024-10-15', size: '4.8 MB' },
		{ title: 'GaN Power Module PM-200 — Application Note', category: 'manuals', date: '2024-08-28', size: '3.2 MB' },
		{ title: 'VoltWerk API Reference — Diagnostic Protocol v2.1', category: 'manuals', date: '2024-07-05', size: '2.1 MB' }
	];

	const filters = ['all', 'datasheets', 'whitepapers', 'certifications', 'manuals'] as const;

	const categoryStats: Record<string, number> = {
		all: allDocuments.length,
		datasheets: allDocuments.filter(d => d.category === 'datasheets').length,
		whitepapers: allDocuments.filter(d => d.category === 'whitepapers').length,
		certifications: allDocuments.filter(d => d.category === 'certifications').length,
		manuals: allDocuments.filter(d => d.category === 'manuals').length
	};

	let searchQuery = $state('');
	let activeFilter = $state<string>('all');

	let filteredDocs = $derived(
		allDocuments.filter((doc) => {
			const matchesFilter = activeFilter === 'all' || doc.category === activeFilter;
			const matchesSearch = !searchQuery.trim() ||
				doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
				doc.category.toLowerCase().includes(searchQuery.toLowerCase());
			return matchesFilter && matchesSearch;
		})
	);
</script>

<svelte:head>
	<title>Documents — VoltWerk</title>
</svelte:head>

<!-- Hero -->
<section class="page-hero section">
	<div class="container hero-container">
		<GridOverlay />
		<div class="hero-inner" use:reveal={{ variant: 'slide-up', duration: 0.9 }}>
			<div class="hero-eyebrow">
				<span class="eyebrow-line"></span>
				<span class="eyebrow-text mono">{$t('documents_page.hero_tag')}</span>
			</div>
			<h1 class="hero-headline">{$t('documents_page.hero_headline')}</h1>
			<p class="hero-text">{$t('documents_page.hero_text')}</p>
		</div>

		<div class="doc-stats" use:reveal={{ variant: 'fade', delay: 0.3, duration: 0.8 }}>
			{#each filters as f}
				<button
					class="doc-stat-card"
					class:active={activeFilter === f}
					onclick={() => (activeFilter = f)}
				>
					<span class="doc-stat-val" use:countUp={{ duration: 1 }}>{categoryStats[f]}</span>
					<span class="doc-stat-lbl mono">{$t(`documents_page.filters.${f}`)}</span>
				</button>
			{/each}
		</div>
	</div>
</section>

<section class="section docs-section">
	<div class="container">
		<div class="search-bar" use:reveal={{ variant: 'fade', duration: 0.7 }}>
			<div class="search-input-wrapper">
				<svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<circle cx="11" cy="11" r="8" />
					<line x1="21" y1="21" x2="16.65" y2="16.65" />
				</svg>
				<input
					type="text"
					bind:value={searchQuery}
					placeholder={$t('documents_page.search_placeholder')}
					class="search-input"
				/>
				{#if searchQuery}
					<button class="search-clear" aria-label="Clear search" onclick={() => (searchQuery = '')}>
						<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
							<line x1="18" y1="6" x2="6" y2="18" />
							<line x1="6" y1="6" x2="18" y2="18" />
						</svg>
					</button>
				{/if}
			</div>
			<div class="filter-chips">
				{#each filters as filter}
					<button
						class="chip mono"
						class:active={activeFilter === filter}
						onclick={() => (activeFilter = filter)}
					>
						{$t(`documents_page.filters.${filter}`)}
						<span class="chip-count">{categoryStats[filter]}</span>
					</button>
				{/each}
			</div>
		</div>

		<div class="results-meta mono" use:reveal={{ variant: 'fade', duration: 0.4 }}>
			{filteredDocs.length} {filteredDocs.length === 1 ? 'document' : 'documents'} found
		</div>

		{#if filteredDocs.length > 0}
			<div class="docs-grid" use:reveal={{ variant: 'slide-up', children: true, stagger: 0.04, duration: 0.5 }}>
				{#each filteredDocs as doc (doc.title)}
					<DocumentCard {...doc} />
				{/each}
			</div>
		{:else}
			<div class="empty-state" use:reveal={{ variant: 'fade' }}>
				<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--c-text-dim)" stroke-width="1">
					<circle cx="11" cy="11" r="8" />
					<line x1="21" y1="21" x2="16.65" y2="16.65" />
					<line x1="8" y1="11" x2="14" y2="11" />
				</svg>
				<p>{$t('documents_page.no_results')}</p>
				<button class="btn btn-ghost" onclick={() => { searchQuery = ''; activeFilter = 'all'; }}>Clear filters</button>
			</div>
		{/if}
	</div>
</section>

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

	.doc-stats {
		display: flex;
		justify-content: center;
		gap: var(--space-sm);
		margin-top: var(--space-2xl);
		padding-top: var(--space-2xl);
		border-top: 1px solid var(--c-border);
		position: relative;
		z-index: 1;
	}

	.doc-stat-card {
		padding: var(--space-md) var(--space-lg);
		background: var(--c-surface);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
		cursor: pointer;
		transition: border-color 0.3s ease, background 0.3s ease;
		text-align: center;
		min-width: 100px;
	}

	.doc-stat-card:hover {
		border-color: var(--c-border-strong);
	}

	.doc-stat-card.active {
		border-color: var(--c-accent);
		background: rgba(0, 229, 255, 0.04);
	}

	.doc-stat-val {
		display: block;
		font-family: var(--font-display);
		font-size: var(--fs-2xl);
		font-weight: var(--fw-extrabold);
		color: var(--c-text);
		line-height: 1;
	}

	.doc-stat-card.active .doc-stat-val {
		color: var(--c-accent);
	}

	.doc-stat-lbl {
		display: block;
		font-size: 0.5rem;
		color: var(--c-text-muted);
		text-transform: uppercase;
		letter-spacing: 0.1em;
		margin-top: 2px;
	}

	.docs-section {
		background: var(--c-base);
	}

	.search-bar {
		margin-bottom: var(--space-lg);
	}

	.search-input-wrapper {
		position: relative;
		margin-bottom: var(--space-md);
	}

	.search-icon {
		position: absolute;
		left: 1rem;
		top: 50%;
		transform: translateY(-50%);
		color: var(--c-text-dim);
		pointer-events: none;
	}

	.search-input {
		width: 100%;
		padding: 0.85rem 3rem 0.85rem 2.5rem;
		background: var(--c-surface);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-sm);
		color: var(--c-text);
		font-size: var(--fs-base);
		outline: none;
		transition: border-color 0.2s ease, box-shadow 0.2s ease;
	}

	.search-input::placeholder {
		color: var(--c-text-dim);
	}

	.search-input:focus {
		border-color: var(--c-accent);
		box-shadow: 0 0 0 2px var(--c-accent-glow);
	}

	.search-clear {
		position: absolute;
		right: 1rem;
		top: 50%;
		transform: translateY(-50%);
		color: var(--c-text-muted);
		cursor: pointer;
		background: none;
		border: none;
		padding: 4px;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: color 0.2s ease;
	}

	.search-clear:hover {
		color: var(--c-text);
	}

	.filter-chips {
		display: flex;
		gap: var(--space-sm);
		flex-wrap: wrap;
	}

	.chip {
		padding: 0.4rem 1rem;
		border-radius: var(--radius-sm);
		font-size: 0.65rem;
		font-weight: var(--fw-medium);
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--c-text-muted);
		background: transparent;
		border: 1px solid var(--c-border);
		cursor: pointer;
		transition: all 0.25s ease;
		display: flex;
		align-items: center;
		gap: var(--space-xs);
	}

	.chip:hover {
		border-color: var(--c-border-strong);
		color: var(--c-text);
	}

	.chip.active {
		background: var(--c-accent);
		color: var(--c-base);
		border-color: var(--c-accent);
	}

	.chip-count {
		font-size: 0.55rem;
		opacity: 0.6;
	}

	.results-meta {
		font-size: 0.6rem;
		color: var(--c-text-dim);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		margin-bottom: var(--space-lg);
	}

	.docs-grid {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.empty-state {
		text-align: center;
		padding: var(--space-4xl) var(--space-xl);
		color: var(--c-text-dim);
	}

	.empty-state p {
		margin-top: var(--space-md);
		font-size: var(--fs-md);
		margin-bottom: var(--space-lg);
	}

	@media (max-width: 768px) {
		.hero-headline {
			font-size: var(--fs-3xl);
		}
		.doc-stats {
			flex-wrap: wrap;
			gap: var(--space-xs);
		}
		.doc-stat-card {
			min-width: 80px;
		}
	}
</style>
