import { flushSync } from 'svelte';
import { cleanup, render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, test, vi } from 'vitest';

import BirdForm from './BirdForm.svelte';
import { type Bird } from '../constants';

describe('BirdForm Component', () => {
	afterEach(() => {
		cleanup();
	});

	test('Form starts out disabled', () => {
		const addBird = vi.fn();
		render(BirdForm, { addBird });

		const submitButton = screen.getByRole('button');
		expect(submitButton).toBeDisabled();
	});

	test('Can successfully submit a new bird', async () => {
		const user = userEvent.setup();
		const mockAddBird = vi.fn();
		render(BirdForm, { addBird: mockAddBird });

		const testName = 'Test Bird';
		const testSpecies = 'chicken';
		const isLaying = true;

		const submitButton = screen.getByRole('button');
		expect(submitButton).toBeDisabled();

		const nameInput = screen.getByLabelText(/name/i);
		await user.type(nameInput, 'Test Bird');

		const chickenRadioOption = screen.getByRole('radio', { name: /chicken/i });
		await user.click(chickenRadioOption);

		const isLayingCheckbox = screen.getByRole('checkbox');
		await user.click(isLayingCheckbox);

		flushSync();

		expect(submitButton).not.toBeDisabled();
		await user.click(submitButton);

		const submittedBird = mockAddBird.mock.lastCall?.[0] as Bird;
		expect(submittedBird.name).toBe(testName);
		expect(submittedBird.species).toBe(testSpecies);
		expect(submittedBird.isLaying).toBe(isLaying);
	});

	test('Resets form after submit', async () => {
		const user = userEvent.setup();
		const mockAddBird = vi.fn();
		render(BirdForm, { addBird: mockAddBird });

		const nameInput = screen.getByLabelText(/name/i);
		expect(nameInput).toHaveValue('');
		await user.type(nameInput, 'Test Bird');
		expect(nameInput).toHaveValue('Test Bird');

		const chickenRadioOption = screen.getByRole('radio', { name: /chicken/i });
		await user.click(chickenRadioOption);
		expect(chickenRadioOption).toBeChecked();

		const isLayingCheckbox = screen.getByRole('checkbox');
		await user.click(isLayingCheckbox);
		expect(isLayingCheckbox).toBeChecked();

		const submitButton = screen.getByRole('button');
		await user.click(submitButton);

		expect(nameInput).toHaveValue('');
		expect(chickenRadioOption).not.toBeChecked();
		expect(nameInput).not.toBeChecked();
	});
});
