import { describe, test, expect } from 'vitest';

import { Flock } from './logic.svelte';

describe('Flock', () => {
	test('It resets the newBird state to default state after adding a bird', () => {
		const flock = new Flock();
		const startingLength = flock.birds.length;

		flock.newBird.name = 'test bird';

		flock.addBird({ preventDefault: () => {} } as SubmitEvent & {
			currentTarget: EventTarget & HTMLFormElement;
		});

		expect(flock.birds.length).toBe(startingLength + 1);
		expect(flock.newBird.name).toBe('');
	});
});
