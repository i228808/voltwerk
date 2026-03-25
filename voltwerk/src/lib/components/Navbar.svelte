<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { t, locale, toggleLocale } from '$lib/i18n';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';

	let scrolled = $state(false);
	let mobileOpen = $state(false);
	let navEl: HTMLElement | undefined = $state();

	const links = [
		{ href: '/', key: 'nav.home' },
		{ href: '/about', key: 'nav.about' },
		{ href: '/services', key: 'nav.services' },
		{ href: '/documents', key: 'nav.documents' },
		{ href: '/contact', key: 'nav.contact' }
	];

	function handleScroll() {
		scrolled = window.scrollY > 40;
	}

	function closeMobile() {
		mobileOpen = false;
	}

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		if (navEl) {
			const navItems = navEl.querySelectorAll('.nav-link, .lang-toggle, .nav-cta');
			gsap.fromTo(navEl.querySelector('.logo')!,
				{ opacity: 0, x: -20 },
				{ opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: 0.2 }
			);
			gsap.fromTo(navItems,
				{ opacity: 0, y: -10 },
				{ opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out', delay: 0.4 }
			);
		}
	});
</script>

<svelte:window onscroll={handleScroll} />

<nav class="navbar" class:scrolled bind:this={navEl} aria-label="Main navigation">
	<div class="navbar-inner container">
		<a href="/" class="logo" onclick={closeMobile}>
			<span class="logo-volt">Volt</span><span class="logo-werk">Werk</span>
			<span class="logo-dot"></span>
		</a>

		<ul class="nav-links" class:open={mobileOpen}>
			{#each links as link}
				<li>
					<a
						href={link.href}
						class="nav-link"
						class:active={page.url.pathname === link.href}
						onclick={closeMobile}
					>
						{$t(link.key)}
					</a>
				</li>
			{/each}
			<li class="nav-lang-mobile">
				<button class="lang-toggle" onclick={() => { toggleLocale(); closeMobile(); }}>
					{$locale === 'en' ? 'DE' : 'EN'}
				</button>
			</li>
		</ul>

		<div class="nav-actions">
			<button class="lang-toggle desktop-only" onclick={toggleLocale} aria-label="Switch language">
				<span class="lang-current">{$locale.toUpperCase()}</span>
				<span class="lang-divider">/</span>
				<span class="lang-other">{$locale === 'en' ? 'DE' : 'EN'}</span>
			</button>
			<a href="/contact" class="btn btn-primary nav-cta">{$t('nav.contact')}</a>
			<button
				class="hamburger"
				class:open={mobileOpen}
				onclick={() => (mobileOpen = !mobileOpen)}
				aria-label="Toggle menu"
				aria-expanded={mobileOpen}
			>
				<span></span>
				<span></span>
				<span></span>
			</button>
		</div>
	</div>
</nav>

{#if mobileOpen}
	<button class="mobile-overlay" onclick={closeMobile} aria-label="Close menu"></button>
{/if}

<style>
	.navbar {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 1000;
		height: var(--nav-height);
		transition: background 0.4s ease, box-shadow 0.4s ease, backdrop-filter 0.4s ease;
	}

	.navbar.scrolled {
		background: rgba(6, 9, 17, 0.9);
		backdrop-filter: blur(24px) saturate(1.2);
		-webkit-backdrop-filter: blur(24px) saturate(1.2);
		box-shadow: 0 1px 0 var(--c-border), 0 8px 32px rgba(0, 0, 0, 0.3);
	}

	.navbar-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 100%;
	}

	.logo {
		font-family: var(--font-display);
		font-size: 1.4rem;
		font-weight: var(--fw-extrabold);
		letter-spacing: -0.04em;
		text-decoration: none;
		z-index: 10;
		display: flex;
		align-items: center;
		gap: 2px;
	}

	.logo-volt {
		color: var(--c-text);
	}

	.logo-werk {
		color: var(--c-accent);
	}

	.logo-dot {
		display: inline-block;
		width: 5px;
		height: 5px;
		background: var(--c-accent);
		border-radius: 50%;
		margin-left: 1px;
		align-self: flex-end;
		margin-bottom: 4px;
	}

	.nav-links {
		display: flex;
		align-items: center;
		gap: var(--space-xl);
		list-style: none;
	}

	.nav-link {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: var(--fw-medium);
		color: var(--c-text-secondary);
		text-decoration: none;
		text-transform: uppercase;
		letter-spacing: 0.12em;
		transition: color 0.25s ease;
		position: relative;
		padding-bottom: 2px;
	}

	.nav-link::after {
		content: '';
		position: absolute;
		bottom: -2px;
		left: 0;
		width: 0;
		height: 1px;
		background: var(--c-accent);
		transition: width 0.4s var(--ease-out-expo);
	}

	.nav-link:hover,
	.nav-link.active {
		color: var(--c-text);
	}

	.nav-link.active::after,
	.nav-link:hover::after {
		width: 100%;
	}

	.nav-actions {
		display: flex;
		align-items: center;
		gap: var(--space-md);
		z-index: 10;
	}

	.lang-toggle {
		display: inline-flex;
		align-items: center;
		gap: 3px;
		padding: 0.3rem 0.6rem;
		font-family: var(--font-mono);
		font-size: 0.65rem;
		font-weight: var(--fw-medium);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		cursor: pointer;
		background: transparent;
		border: 1px solid var(--c-border-strong);
		border-radius: var(--radius-sm);
		transition: all 0.25s ease;
	}

	.lang-current {
		color: var(--c-accent);
	}

	.lang-divider {
		color: var(--c-text-dim);
	}

	.lang-other {
		color: var(--c-text-muted);
	}

	.lang-toggle:hover {
		border-color: var(--c-accent);
		background: rgba(0, 229, 255, 0.05);
	}

	.nav-cta {
		font-size: 0.7rem;
		padding: 0.5rem 1.25rem;
		letter-spacing: 0.08em;
	}

	.nav-lang-mobile {
		display: none;
	}

	.hamburger {
		display: none;
		flex-direction: column;
		justify-content: center;
		gap: 5px;
		width: 28px;
		height: 28px;
		background: none;
		border: none;
		cursor: pointer;
		z-index: 10;
	}

	.hamburger span {
		display: block;
		width: 100%;
		height: 1.5px;
		background: var(--c-text);
		border-radius: 2px;
		transition: all 0.35s var(--ease-out-expo);
		transform-origin: center;
	}

	.hamburger.open span:nth-child(1) {
		transform: translateY(6.5px) rotate(45deg);
	}
	.hamburger.open span:nth-child(2) {
		opacity: 0;
		transform: scaleX(0);
	}
	.hamburger.open span:nth-child(3) {
		transform: translateY(-6.5px) rotate(-45deg);
	}

	.mobile-overlay {
		display: none;
	}

	@media (max-width: 768px) {
		.nav-links {
			position: fixed;
			top: 0;
			right: -100%;
			width: 300px;
			height: 100dvh;
			flex-direction: column;
			align-items: flex-start;
			justify-content: center;
			gap: var(--space-lg);
			padding: var(--space-2xl);
			background: var(--c-surface);
			border-left: 1px solid var(--c-border);
			transition: right 0.5s var(--ease-out-expo);
			z-index: 999;
		}

		.nav-links.open {
			right: 0;
		}

		.nav-link {
			font-size: var(--fs-sm);
			font-family: var(--font-heading);
			letter-spacing: 0.06em;
		}

		.nav-lang-mobile {
			display: block;
			margin-top: var(--space-md);
		}

		.desktop-only, .nav-cta {
			display: none;
		}

		.hamburger {
			display: flex;
		}

		.mobile-overlay {
			display: block;
			position: fixed;
			inset: 0;
			background: rgba(0, 0, 0, 0.6);
			z-index: 998;
			border: none;
			cursor: pointer;
		}
	}
</style>
