<script lang="ts">
	import '$lib/styles/global.css';
	import { onMount } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import { initSmoothScroll, destroySmoothScroll } from '$lib/smooth-scroll';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { children } = $props();
	let overlayEl: HTMLDivElement | undefined = $state();

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);
		initSmoothScroll();

		return () => {
			destroySmoothScroll();
		};
	});

	onNavigate((navigation) => {
		if (!document.startViewTransition && overlayEl) {
			return new Promise((resolve) => {
				const tl = gsap.timeline({
					onComplete: () => resolve()
				});
				tl.fromTo(overlayEl!, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.in' });
				tl.add(() => {
					navigation.complete.then(() => {
						window.scrollTo(0, 0);
						ScrollTrigger.refresh();
						gsap.fromTo(overlayEl!, { opacity: 1 }, {
							opacity: 0,
							duration: 0.4,
							ease: 'power2.out',
							delay: 0.05,
						});
					});
				});
			});
		}

		if (document.startViewTransition) {
			return new Promise((resolve) => {
				document.startViewTransition(async () => {
					resolve();
					await navigation.complete;
					window.scrollTo(0, 0);
					ScrollTrigger.refresh();
				});
			});
		}
	});
</script>

<svelte:head>
	<title>VoltWerk — Precision Power Electronics</title>
	<meta name="description" content="German-engineered power electronics for electric vehicles and industrial systems." />
</svelte:head>

<div class="page-transition-overlay" bind:this={overlayEl}></div>
<Navbar />
<main>
	{@render children()}
</main>
<Footer />

<style>
	main {
		min-height: 100dvh;
		padding-top: var(--nav-height);
	}

	.page-transition-overlay {
		opacity: 0;
	}

	@view-transition {
		navigation: auto;
	}

	:root::view-transition-old(root) {
		animation: fade-out 0.3s ease;
	}
	:root::view-transition-new(root) {
		animation: fade-in 0.4s ease;
	}

	@keyframes fade-out {
		to { opacity: 0; transform: scale(0.98); }
	}
	@keyframes fade-in {
		from { opacity: 0; transform: scale(1.02); }
	}
</style>
