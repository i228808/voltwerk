<script lang="ts">
	let { class: className = '' }: { class?: string } = $props();
</script>

<div class="circuit-bg {className}" aria-hidden="true">
	<svg viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
		<!-- Horizontal traces -->
		<path d="M0 200 H400 L450 250 H800" class="trace" style="--delay: 0s" />
		<path d="M0 400 H300 L350 350 H600 L650 400 H1200" class="trace" style="--delay: 1.5s" />
		<path d="M0 600 H500 L550 550 H900 L950 600 H1200" class="trace" style="--delay: 3s" />

		<!-- Vertical traces -->
		<path d="M300 0 V300 L350 350 V800" class="trace" style="--delay: 0.8s" />
		<path d="M600 0 V200 L650 250 V600" class="trace" style="--delay: 2.2s" />
		<path d="M900 0 V400 L950 450 V800" class="trace" style="--delay: 1s" />

		<!-- Diagonal connectors -->
		<path d="M200 100 L300 200" class="trace" style="--delay: 2s" />
		<path d="M700 300 L800 200" class="trace" style="--delay: 3.5s" />
		<path d="M500 500 L600 600" class="trace" style="--delay: 4s" />
		<path d="M1000 200 L1100 300" class="trace" style="--delay: 1.2s" />

		<!-- Junction nodes -->
		<circle cx="300" cy="200" r="4" class="node" style="--delay: 0.5s" />
		<circle cx="450" cy="250" r="4" class="node" style="--delay: 1s" />
		<circle cx="600" cy="200" r="4" class="node" style="--delay: 1.5s" />
		<circle cx="350" cy="350" r="4" class="node" style="--delay: 2s" />
		<circle cx="650" cy="400" r="4" class="node" style="--delay: 2.5s" />
		<circle cx="550" cy="550" r="4" class="node" style="--delay: 3s" />
		<circle cx="950" cy="450" r="4" class="node" style="--delay: 3.5s" />
		<circle cx="800" cy="200" r="3" class="node" style="--delay: 4s" />

		<!-- Energy pulses traveling along paths -->
		<circle r="3" class="pulse">
			<animateMotion dur="4s" repeatCount="indefinite" begin="0s">
				<mpath href="#pulse-path-1" />
			</animateMotion>
		</circle>
		<circle r="3" class="pulse">
			<animateMotion dur="5s" repeatCount="indefinite" begin="1.5s">
				<mpath href="#pulse-path-2" />
			</animateMotion>
		</circle>
		<circle r="2.5" class="pulse">
			<animateMotion dur="6s" repeatCount="indefinite" begin="3s">
				<mpath href="#pulse-path-3" />
			</animateMotion>
		</circle>

		<!-- Hidden paths for pulse motion -->
		<path id="pulse-path-1" d="M0 200 H400 L450 250 H800" fill="none" />
		<path id="pulse-path-2" d="M0 400 H300 L350 350 H600 L650 400 H1200" fill="none" />
		<path id="pulse-path-3" d="M300 0 V300 L350 350 V800" fill="none" />
	</svg>
</div>

<style>
	.circuit-bg {
		position: absolute;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
		opacity: 0.35;
	}

	svg {
		width: 100%;
		height: 100%;
	}

	.trace {
		stroke: var(--c-accent);
		stroke-width: 1;
		opacity: 0.3;
		stroke-dasharray: 8 12;
		animation: trace-flow 20s linear infinite;
		animation-delay: var(--delay, 0s);
	}

	@keyframes trace-flow {
		from { stroke-dashoffset: 0; }
		to { stroke-dashoffset: -200; }
	}

	.node {
		fill: var(--c-accent);
		opacity: 0;
		animation: node-pulse 3s ease-in-out infinite;
		animation-delay: var(--delay, 0s);
	}

	@keyframes node-pulse {
		0%, 100% { opacity: 0.2; }
		50% { opacity: 0.8; }
	}

	.pulse {
		fill: var(--c-accent);
		filter: drop-shadow(0 0 6px var(--c-accent));
		opacity: 0.9;
	}

	@media (prefers-reduced-motion: reduce) {
		.trace, .node { animation: none; opacity: 0.15; }
		.pulse { display: none; }
	}
</style>
