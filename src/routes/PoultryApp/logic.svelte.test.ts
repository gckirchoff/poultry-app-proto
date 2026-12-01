import { describe, test, expect } from 'vitest';

import { Flock } from './logic.svelte';

describe('Flock', () => {
	test('Can add a new bird', () => {
		const flock = new Flock();
		const startingLength = flock.birds.length;

		flock.addBird({ name: 'test-bird', species: 'chicken', isLaying: true });

		expect(flock.birds.length).toBe(startingLength + 1);
		expect(flock.birds.at(-1)?.name).toBe('test-bird');
	});
});
