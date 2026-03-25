import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
	gsap.registerPlugin(ScrollTrigger);
}

export type RevealVariant = 'fade' | 'slide-up' | 'slide-left' | 'slide-right' | 'scale' | 'clip' | 'none';

interface RevealOptions {
	variant?: RevealVariant;
	delay?: number;
	duration?: number;
	stagger?: number;
	children?: boolean;
	start?: string;
	scrub?: boolean | number;
	markers?: boolean;
}

const variantProps: Record<RevealVariant, gsap.TweenVars> = {
	'fade': { opacity: 0 },
	'slide-up': { opacity: 0, y: 60 },
	'slide-left': { opacity: 0, x: -80 },
	'slide-right': { opacity: 0, x: 80 },
	'scale': { opacity: 0, scale: 0.85 },
	'clip': { clipPath: 'inset(100% 0% 0% 0%)' },
	'none': {}
};

const variantTo: Record<RevealVariant, gsap.TweenVars> = {
	'fade': { opacity: 1 },
	'slide-up': { opacity: 1, y: 0 },
	'slide-left': { opacity: 1, x: 0 },
	'slide-right': { opacity: 1, x: 0 },
	'scale': { opacity: 1, scale: 1 },
	'clip': { clipPath: 'inset(0% 0% 0% 0%)' },
	'none': {}
};

export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	const {
		variant = 'slide-up',
		delay = 0,
		duration = 1,
		stagger = 0.1,
		children = false,
		start = 'top 85%',
		scrub = false,
	} = options;

	const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (prefersReduced || variant === 'none') return {};

	const targets = children ? node.children : node;
	const from = variantProps[variant];
	const to = variantTo[variant];

	gsap.set(targets, from);

	const tween = gsap.to(targets, {
		...to,
		duration,
		delay,
		stagger: children ? stagger : 0,
		ease: 'power3.out',
		scrollTrigger: {
			trigger: node,
			start,
			scrub,
			toggleActions: 'play none none none',
		}
	});

	return {
		destroy() {
			tween.scrollTrigger?.kill();
			tween.kill();
		}
	};
}

export function parallax(node: HTMLElement, options: { speed?: number; direction?: 'y' | 'x' } = {}) {
	const { speed = 50, direction = 'y' } = options;

	const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (prefersReduced) return {};

	const tween = gsap.to(node, {
		[direction]: speed,
		ease: 'none',
		scrollTrigger: {
			trigger: node,
			start: 'top bottom',
			end: 'bottom top',
			scrub: true,
		}
	});

	return {
		destroy() {
			tween.scrollTrigger?.kill();
			tween.kill();
		}
	};
}

export function countUp(node: HTMLElement, options: { end?: number; duration?: number; suffix?: string; prefix?: string } = {}) {
	const textContent = node.textContent?.trim() ?? '0';
	const numericVal = parseFloat(textContent.replace(/[^0-9.]/g, ''));
	const end = options.end ?? numericVal;
	const suffix = options.suffix ?? textContent.replace(/[0-9.]/g, '');
	const prefix = options.prefix ?? '';
	const duration = options.duration ?? 2;
	const hasDecimal = textContent.includes('.');

	const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (prefersReduced) return {};

	const obj = { val: 0 };
	node.textContent = prefix + '0' + suffix;

	const tween = gsap.to(obj, {
		val: end,
		duration,
		ease: 'power2.out',
		scrollTrigger: {
			trigger: node,
			start: 'top 80%',
			toggleActions: 'play none none none',
		},
		onUpdate() {
			node.textContent = prefix + (hasDecimal ? obj.val.toFixed(1) : Math.round(obj.val).toString()) + suffix;
		}
	});

	return {
		destroy() {
			tween.scrollTrigger?.kill();
			tween.kill();
		}
	};
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&';

export function textScramble(node: HTMLElement, options: { duration?: number; delay?: number } = {}) {
	const { duration = 1.5, delay = 0 } = options;
	const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (prefersReduced) return {};

	const originalText = node.textContent ?? '';
	const length = originalText.length;
	const obj = { progress: 0 };

	node.textContent = originalText.split('').map(c => c === ' ' ? ' ' : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]).join('');

	const tween = gsap.to(obj, {
		progress: 1,
		duration,
		delay,
		ease: 'power2.inOut',
		scrollTrigger: {
			trigger: node,
			start: 'top 85%',
			toggleActions: 'play none none none',
		},
		onUpdate() {
			const revealed = Math.floor(obj.progress * length);
			let result = '';
			for (let i = 0; i < length; i++) {
				if (originalText[i] === ' ') {
					result += ' ';
				} else if (i < revealed) {
					result += originalText[i];
				} else {
					result += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
				}
			}
			node.textContent = result;
		},
		onComplete() {
			node.textContent = originalText;
		}
	});

	return {
		destroy() {
			tween.scrollTrigger?.kill();
			tween.kill();
			node.textContent = originalText;
		}
	};
}

export function magnetic(node: HTMLElement, options: { strength?: number } = {}) {
	const { strength = 0.3 } = options;
	const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (prefersReduced) return {};

	function onMouseMove(e: MouseEvent) {
		const rect = node.getBoundingClientRect();
		const cx = rect.left + rect.width / 2;
		const cy = rect.top + rect.height / 2;
		const dx = (e.clientX - cx) * strength;
		const dy = (e.clientY - cy) * strength;

		gsap.to(node, {
			x: dx,
			y: dy,
			duration: 0.4,
			ease: 'power3.out'
		});
	}

	function onMouseLeave() {
		gsap.to(node, {
			x: 0,
			y: 0,
			duration: 0.6,
			ease: 'elastic.out(1, 0.4)'
		});
	}

	node.addEventListener('mousemove', onMouseMove);
	node.addEventListener('mouseleave', onMouseLeave);

	return {
		destroy() {
			node.removeEventListener('mousemove', onMouseMove);
			node.removeEventListener('mouseleave', onMouseLeave);
			gsap.set(node, { x: 0, y: 0 });
		}
	};
}

export function horizontalScroll(node: HTMLElement) {
	const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (prefersReduced) return {};

	const inner = node.querySelector('[data-horizontal-inner]') as HTMLElement;
	if (!inner) return {};

	const getScrollAmount = () => -(inner.scrollWidth - node.clientWidth);

	const tween = gsap.to(inner, {
		x: getScrollAmount,
		ease: 'none',
		scrollTrigger: {
			trigger: node,
			start: 'top top',
			end: () => `+=${inner.scrollWidth - node.clientWidth}`,
			pin: true,
			scrub: 1,
			invalidateOnRefresh: true,
		}
	});

	return {
		destroy() {
			tween.scrollTrigger?.kill();
			tween.kill();
		}
	};
}

export function drawPath(node: SVGPathElement, options: { duration?: number; delay?: number } = {}) {
	const { duration = 2, delay = 0 } = options;
	const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (prefersReduced) return {};

	const length = node.getTotalLength();
	gsap.set(node, { strokeDasharray: length, strokeDashoffset: length });

	const tween = gsap.to(node, {
		strokeDashoffset: 0,
		duration,
		delay,
		ease: 'power2.inOut',
		scrollTrigger: {
			trigger: node,
			start: 'top 80%',
			toggleActions: 'play none none none',
		}
	});

	return {
		destroy() {
			tween.scrollTrigger?.kill();
			tween.kill();
		}
	};
}
