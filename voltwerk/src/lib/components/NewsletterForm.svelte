<script lang="ts">
	import { t } from '$lib/i18n';

	let email = $state('');
	let submitted = $state(false);

	function handleSubmit(e: Event) {
		e.preventDefault();
		if (email.trim()) {
			submitted = true;
			email = '';
		}
	}
</script>

{#if submitted}
	<p class="success-msg mono">{$t('footer.newsletter_success')}</p>
{:else}
	<form class="newsletter-form" onsubmit={handleSubmit}>
		<input
			type="email"
			bind:value={email}
			placeholder={$t('footer.newsletter_placeholder')}
			required
			class="newsletter-input"
		/>
		<button type="submit" class="btn btn-primary newsletter-btn">
			{$t('footer.newsletter_btn')}
		</button>
	</form>
{/if}

<style>
	.newsletter-form {
		display: flex;
		gap: var(--space-sm);
	}

	.newsletter-input {
		flex: 1;
		padding: 0.6rem 1rem;
		background: var(--c-base);
		border: 1px solid var(--c-border-strong);
		border-radius: var(--radius-sm);
		color: var(--c-text);
		font-size: var(--fs-sm);
		outline: none;
		transition: border-color 0.2s ease;
		min-width: 0;
	}

	.newsletter-input::placeholder {
		color: var(--c-text-dim);
	}

	.newsletter-input:focus {
		border-color: var(--c-accent);
	}

	.newsletter-btn {
		font-size: 0.65rem;
		padding: 0.6rem 1rem;
		flex-shrink: 0;
	}

	.success-msg {
		color: var(--c-green);
		font-size: 0.7rem;
		font-weight: var(--fw-medium);
		letter-spacing: 0.05em;
	}

	@media (max-width: 480px) {
		.newsletter-form {
			flex-direction: column;
		}
	}
</style>
