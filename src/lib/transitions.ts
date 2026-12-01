import type { TransitionConfig } from 'svelte/transition';
import { linear } from 'svelte/easing';

export const blur = (
	node: HTMLElement,
	params: { amount?: number; delay?: number; duration?: number; easing?: (t: number) => number }
): TransitionConfig => {
	const originallySetOpacity = +getComputedStyle(node).opacity;

	const maxBlur = params.amount ?? 5;

	const styleToHave = (fractionThrough: number) => {
		const fractionLeft = 1 - fractionThrough;
		const currentOpacity = originallySetOpacity * fractionThrough;
		const currentBlur = fractionLeft * maxBlur;

		return `opacity: ${currentOpacity}; filter: blur(${currentBlur}px)`;
	};

	return {
		delay: params.delay ?? 0,
		duration: params.duration ?? 400,
		easing: params.easing ?? linear,
		css: styleToHave
	};
};
