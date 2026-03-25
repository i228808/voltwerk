<script lang="ts">
	import { t, ta } from '$lib/i18n';
	import { reveal } from '$lib/actions/reveal';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import FAQAccordion from '$lib/components/FAQAccordion.svelte';
	import GridOverlay from '$lib/components/GridOverlay.svelte';
	import SectionDivider from '$lib/components/SectionDivider.svelte';

	let formData = $state({
		name: '',
		email: '',
		company: '',
		subject: '',
		message: ''
	});

	let errors = $state<Record<string, string>>({});
	let submitted = $state(false);
	let submitting = $state(false);

	function validate(): boolean {
		const newErrors: Record<string, string> = {};
		const req = $t('contact_page.form.required');

		if (!formData.name.trim()) newErrors.name = req;
		if (!formData.email.trim()) {
			newErrors.email = req;
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
			newErrors.email = $t('contact_page.form.invalid_email');
		}
		if (!formData.subject.trim()) newErrors.subject = req;
		if (!formData.message.trim()) newErrors.message = req;

		errors = newErrors;
		return Object.keys(newErrors).length === 0;
	}

	async function handleSubmit(e: Event) {
		e.preventDefault();
		if (!validate()) return;

		submitting = true;
		await new Promise((r) => setTimeout(r, 1200));
		submitting = false;
		submitted = true;
	}

	const subjectOptions = [
		'General Inquiry',
		'Project Consultation',
		'Partnership Opportunity',
		'Career Inquiry',
		'Technical Support',
		'Other'
	];
</script>

<svelte:head>
	<title>Contact — VoltWerk</title>
</svelte:head>

<!-- Hero -->
<section class="page-hero section">
	<div class="container hero-container">
		<GridOverlay />
		<div class="hero-inner" use:reveal={{ variant: 'slide-up', duration: 0.9 }}>
			<div class="hero-eyebrow">
				<span class="eyebrow-line"></span>
				<span class="eyebrow-text mono">{$t('contact_page.hero_tag')}</span>
			</div>
			<h1 class="hero-headline">{$t('contact_page.hero_headline')}</h1>
			<p class="hero-text">{$t('contact_page.hero_text')}</p>
		</div>
	</div>
</section>

<section class="section contact-section">
	<div class="container contact-grid">
		<div class="contact-form-wrapper" use:reveal={{ variant: 'slide-left', duration: 0.9 }}>
			{#if submitted}
				<div class="success-state">
					<div class="success-icon">
						<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
							<polyline points="20 6 9 17 4 12" />
						</svg>
					</div>
					<p class="success-text">{$t('contact_page.form.success')}</p>
					<button class="btn btn-outline reset-btn" onclick={() => { submitted = false; formData = { name: '', email: '', company: '', subject: '', message: '' }; }}>Send Another Message</button>
				</div>
			{:else}
				<form onsubmit={handleSubmit} novalidate>
					<div class="form-row">
						<div class="form-group">
							<label for="name" class="mono">{$t('contact_page.form.name')}</label>
							<input id="name" type="text" bind:value={formData.name} class:error={errors.name} placeholder="Max Müller" />
							{#if errors.name}<span class="field-error">{errors.name}</span>{/if}
						</div>
						<div class="form-group">
							<label for="email" class="mono">{$t('contact_page.form.email')}</label>
							<input id="email" type="email" bind:value={formData.email} class:error={errors.email} placeholder="max@company.de" />
							{#if errors.email}<span class="field-error">{errors.email}</span>{/if}
						</div>
					</div>
					<div class="form-row">
						<div class="form-group">
							<label for="company" class="mono">{$t('contact_page.form.company')}</label>
							<input id="company" type="text" bind:value={formData.company} placeholder="Company GmbH" />
						</div>
						<div class="form-group">
							<label for="subject" class="mono">{$t('contact_page.form.subject')}</label>
							<select id="subject" bind:value={formData.subject} class:error={errors.subject}>
								<option value="" disabled selected>Select a topic</option>
								{#each subjectOptions as opt}
									<option value={opt}>{opt}</option>
								{/each}
							</select>
							{#if errors.subject}<span class="field-error">{errors.subject}</span>{/if}
						</div>
					</div>
					<div class="form-group">
						<label for="message" class="mono">{$t('contact_page.form.message')}</label>
						<textarea id="message" rows="6" bind:value={formData.message} class:error={errors.message} placeholder="Tell us about your project..."></textarea>
						{#if errors.message}<span class="field-error">{errors.message}</span>{/if}
					</div>
					<button type="submit" class="btn btn-primary submit-btn" disabled={submitting}>
						{#if submitting}
							<span class="spinner"></span>
						{/if}
						{$t('contact_page.form.submit')}
					</button>
				</form>
			{/if}
		</div>

		<div class="contact-sidebar" use:reveal={{ variant: 'slide-right', duration: 0.9, delay: 0.15 }}>
			<div class="info-card">
				<h3 class="info-title">{$t('contact_page.info.title')}</h3>

				<div class="info-row">
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
						<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
						<circle cx="12" cy="10" r="3" />
					</svg>
					<span>{$t('contact_page.info.address')}</span>
				</div>

				<div class="info-row">
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
						<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
					</svg>
					<span>{$t('contact_page.info.phone')}</span>
				</div>

				<div class="info-row">
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
						<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
						<polyline points="22,6 12,13 2,6" />
					</svg>
					<span>{$t('contact_page.info.email')}</span>
				</div>

				<div class="info-row">
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
						<circle cx="12" cy="12" r="10" />
						<polyline points="12 6 12 12 16 14" />
					</svg>
					<span>{$t('contact_page.info.hours')}</span>
				</div>
			</div>

			<div class="map-placeholder">
				<div class="map-inner">
					<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--c-text-dim)" stroke-width="1">
						<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
						<circle cx="12" cy="10" r="3" />
					</svg>
					<span class="mono">Stuttgart, Germany</span>
				</div>
			</div>

			<div class="response-card">
				<div class="response-icon">
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--c-accent)" stroke-width="1.5">
						<circle cx="12" cy="12" r="10" />
						<polyline points="12 6 12 12 16 14" />
					</svg>
				</div>
				<div>
					<span class="response-title">Average Response Time</span>
					<span class="response-value mono">&lt; 24 hours</span>
				</div>
			</div>
		</div>
	</div>
</section>

<SectionDivider variant="dots" />

<!-- FAQ -->
<section class="section faq-section">
	<div class="container faq-container">
		<div class="faq-intro" use:reveal={{ variant: 'slide-left', duration: 0.8 }}>
			<SectionHeading tag={$t('contact_page.faq_tag')} headline={$t('contact_page.faq_headline')} />
			<p class="faq-desc">Everything you need to know about working with VoltWerk. Can't find what you're looking for? Reach out directly.</p>
		</div>
		<div class="faq-content" use:reveal={{ variant: 'slide-right', duration: 0.8, delay: 0.1 }}>
			<FAQAccordion items={$ta('contact_page.faq') as { q: string; a: string }[]} />
		</div>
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

	.contact-section {
		background: var(--c-base);
	}

	.contact-grid {
		display: grid;
		grid-template-columns: 1.2fr 0.8fr;
		gap: var(--space-2xl);
		align-items: start;
	}

	.contact-form-wrapper {
		padding: var(--space-2xl);
		background: var(--c-surface);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
	}

	.form-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--space-md);
	}

	.form-group {
		margin-bottom: var(--space-md);
	}

	label {
		display: block;
		font-size: 0.6rem;
		font-weight: var(--fw-medium);
		text-transform: uppercase;
		letter-spacing: 0.12em;
		color: var(--c-text-muted);
		margin-bottom: var(--space-xs);
	}

	input, textarea, select {
		width: 100%;
		padding: 0.75rem 1rem;
		background: var(--c-base);
		border: 1px solid var(--c-border-strong);
		border-radius: var(--radius-sm);
		color: var(--c-text);
		outline: none;
		transition: border-color 0.2s ease, box-shadow 0.2s ease;
	}

	select {
		appearance: none;
		cursor: pointer;
		background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23586879' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
		background-repeat: no-repeat;
		background-position: right 1rem center;
		padding-right: 2.5rem;
	}

	input::placeholder, textarea::placeholder {
		color: var(--c-text-dim);
	}

	input:focus, textarea:focus, select:focus {
		border-color: var(--c-accent);
		box-shadow: 0 0 0 2px var(--c-accent-glow);
	}

	input.error, textarea.error, select.error {
		border-color: var(--c-danger);
	}

	textarea {
		resize: vertical;
		min-height: 140px;
	}

	.field-error {
		display: block;
		font-size: var(--fs-xs);
		color: var(--c-danger);
		margin-top: var(--space-xs);
	}

	.submit-btn {
		width: 100%;
		margin-top: var(--space-sm);
		padding: 0.9rem;
	}

	.submit-btn:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}

	.spinner {
		display: inline-block;
		width: 14px;
		height: 14px;
		border: 2px solid transparent;
		border-top-color: var(--c-base);
		border-radius: 50%;
		animation: spin 0.6s linear infinite;
	}

	@keyframes spin {
		to { transform: rotate(360deg); }
	}

	.success-state {
		text-align: center;
		padding: var(--space-4xl) var(--space-xl);
	}

	.success-icon {
		width: 56px;
		height: 56px;
		border-radius: 50%;
		background: var(--c-green);
		color: var(--c-base);
		display: flex;
		align-items: center;
		justify-content: center;
		margin-inline: auto;
		margin-bottom: var(--space-lg);
	}

	.success-text {
		font-size: var(--fs-md);
		color: var(--c-text);
		margin-bottom: var(--space-xl);
	}

	.reset-btn {
		margin-top: var(--space-md);
	}

	.contact-sidebar {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}

	.info-card {
		padding: var(--space-xl);
		background: var(--c-surface);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
	}

	.info-title {
		font-size: var(--fs-lg);
		font-weight: var(--fw-semibold);
		margin-bottom: var(--space-lg);
	}

	.info-row {
		display: flex;
		align-items: flex-start;
		gap: var(--space-md);
		margin-bottom: var(--space-md);
		color: var(--c-text-secondary);
		font-size: var(--fs-sm);
		line-height: 1.5;
		white-space: pre-line;
	}

	.info-row svg {
		flex-shrink: 0;
		color: var(--c-accent);
		margin-top: 2px;
	}

	.map-placeholder {
		aspect-ratio: 16 / 9;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--c-surface);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
	}

	.map-inner {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-sm);
		color: var(--c-text-dim);
		font-size: 0.7rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.response-card {
		display: flex;
		gap: var(--space-md);
		align-items: center;
		padding: var(--space-lg);
		background: var(--c-surface);
		border: 1px solid var(--c-border);
		border-radius: var(--radius-md);
	}

	.response-icon {
		width: 36px;
		height: 36px;
		border-radius: 50%;
		background: rgba(0, 229, 255, 0.08);
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.response-title {
		display: block;
		font-size: var(--fs-sm);
		color: var(--c-text-secondary);
	}

	.response-value {
		font-size: 0.7rem;
		color: var(--c-accent);
		letter-spacing: 0.06em;
	}

	/* FAQ */
	.faq-section {
		background: var(--c-surface);
	}

	.faq-container {
		display: grid;
		grid-template-columns: 1fr 1.5fr;
		gap: var(--space-3xl);
		align-items: start;
	}

	.faq-intro {
		position: sticky;
		top: calc(var(--nav-height) + var(--space-xl));
	}

	.faq-desc {
		color: var(--c-text-secondary);
		line-height: 1.7;
		margin-top: var(--space-lg);
	}

	@media (max-width: 768px) {
		.hero-headline {
			font-size: var(--fs-3xl);
		}

		.contact-grid {
			grid-template-columns: 1fr;
		}

		.form-row {
			grid-template-columns: 1fr;
		}

		.faq-container {
			grid-template-columns: 1fr;
		}

		.faq-intro {
			position: static;
		}
	}
</style>
