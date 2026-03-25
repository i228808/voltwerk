<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import { t } from '$lib/i18n';
	import SectionHeading from './SectionHeading.svelte';

	const partners = [
		'ISO 26262', 'IEC 61508', 'IATF 16949', 'CE Certified',
		'TÜV Rheinland', 'VDE Tested', 'DIN EN ISO 9001', 'ASPICE Level 2'
	];
</script>

<section class="trust section">
	<div class="container">
		<SectionHeading tag={$t('trust.tag')} headline={$t('trust.headline')} align="center" />
		<div class="trust-track-wrapper" use:reveal={{ variant: 'fade', duration: 1 }}>
			<div class="trust-track">
				{#each [...partners, ...partners] as partner}
					<div class="trust-badge">
						<span class="badge-dot"></span>
						<span class="badge-text mono">{partner}</span>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.trust {
		overflow: hidden;
		background: var(--c-base);
	}

	.trust-track-wrapper {
		overflow: hidden;
		mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
		-webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
	}

	.trust-track {
		display: flex;
		gap: var(--space-2xl);
		animation: scroll-track 35s linear infinite;
		width: max-content;
	}

	@keyframes scroll-track {
		from { transform: translateX(0); }
		to { transform: translateX(-50%); }
	}

	.trust-badge {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		white-space: nowrap;
		flex-shrink: 0;
	}

	.badge-dot {
		width: 4px;
		height: 4px;
		background: var(--c-accent);
		border-radius: 50%;
		flex-shrink: 0;
	}

	.badge-text {
		font-size: 0.7rem;
		font-weight: var(--fw-medium);
		color: var(--c-text-muted);
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	@media (prefers-reduced-motion: reduce) {
		.trust-track {
			animation: none;
			flex-wrap: wrap;
			justify-content: center;
			gap: var(--space-lg);
		}
	}
</style>
