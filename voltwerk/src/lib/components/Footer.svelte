<script lang="ts">
	import { t } from '$lib/i18n';
	import NewsletterForm from './NewsletterForm.svelte';
</script>

<footer class="footer">
	<div class="footer-inner container">
		<div class="footer-top">
			<div class="footer-brand">
				<a href="/" class="footer-logo">
					<span class="logo-volt">Volt</span><span class="logo-werk">Werk</span><span class="logo-dot"></span>
				</a>
				<p class="footer-tagline">{$t('footer.tagline')}</p>
			</div>

			<div class="footer-columns">
				<div class="footer-col">
					<h4 class="footer-col-title mono">{$t('footer.links_company')}</h4>
					<ul>
						<li><a href="/about">{$t('nav.about')}</a></li>
						<li><a href="/services">{$t('nav.services')}</a></li>
						<li><a href="/contact">{$t('nav.contact')}</a></li>
					</ul>
				</div>
				<div class="footer-col">
					<h4 class="footer-col-title mono">{$t('footer.links_resources')}</h4>
					<ul>
						<li><a href="/documents">{$t('nav.documents')}</a></li>
						<li><a href="/">{$t('footer.privacy')}</a></li>
						<li><a href="/">{$t('footer.imprint')}</a></li>
					</ul>
				</div>
				<div class="footer-col footer-newsletter">
					<h4 class="footer-col-title mono">{$t('footer.newsletter_headline')}</h4>
					<p class="newsletter-desc">{$t('footer.newsletter_text')}</p>
					<NewsletterForm />
				</div>
			</div>
		</div>

		<div class="footer-bottom">
			<p class="copyright mono">{$t('footer.copyright')}</p>
		</div>
	</div>
</footer>

<style>
	.footer {
		background: var(--c-surface);
		border-top: 1px solid var(--c-border);
		padding-block: var(--space-4xl) var(--space-xl);
	}

	.footer-top {
		display: grid;
		grid-template-columns: 0.8fr 2fr;
		gap: var(--space-4xl);
		padding-bottom: var(--space-2xl);
		border-bottom: 1px solid var(--c-border);
	}

	.footer-logo {
		font-family: var(--font-display);
		font-size: 1.3rem;
		font-weight: var(--fw-extrabold);
		letter-spacing: -0.04em;
		text-decoration: none;
		display: flex;
		align-items: center;
		gap: 2px;
	}

	.footer-logo .logo-volt {
		color: var(--c-text);
	}
	.footer-logo .logo-werk {
		color: var(--c-accent);
	}
	.logo-dot {
		display: inline-block;
		width: 4px;
		height: 4px;
		background: var(--c-accent);
		border-radius: 50%;
		margin-left: 1px;
		align-self: flex-end;
		margin-bottom: 3px;
	}

	.footer-tagline {
		color: var(--c-text-muted);
		font-size: var(--fs-sm);
		margin-top: var(--space-sm);
		max-width: 240px;
	}

	.footer-columns {
		display: grid;
		grid-template-columns: 1fr 1fr 1.5fr;
		gap: var(--space-2xl);
	}

	.footer-col-title {
		font-size: 0.6rem;
		font-weight: var(--fw-semibold);
		text-transform: uppercase;
		letter-spacing: 0.15em;
		color: var(--c-text-muted);
		margin-bottom: var(--space-md);
	}

	.footer-col ul {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.footer-col a {
		font-size: var(--fs-sm);
		color: var(--c-text-muted);
		transition: color 0.2s ease;
	}

	.footer-col a:hover {
		color: var(--c-accent);
	}

	.newsletter-desc {
		font-size: var(--fs-sm);
		color: var(--c-text-muted);
		margin-bottom: var(--space-md);
		line-height: 1.5;
	}

	.footer-bottom {
		padding-top: var(--space-xl);
		text-align: center;
	}

	.copyright {
		font-size: 0.6rem;
		color: var(--c-text-dim);
		letter-spacing: 0.05em;
	}

	@media (max-width: 768px) {
		.footer-top {
			grid-template-columns: 1fr;
			gap: var(--space-2xl);
		}

		.footer-columns {
			grid-template-columns: 1fr 1fr;
		}

		.footer-newsletter {
			grid-column: 1 / -1;
		}
	}

	@media (max-width: 480px) {
		.footer-columns {
			grid-template-columns: 1fr;
		}
	}
</style>
