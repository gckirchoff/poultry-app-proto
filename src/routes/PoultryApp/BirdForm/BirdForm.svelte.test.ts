import { flushSync } from 'svelte';
import { describe, expect, test, vi } from 'vitest';

import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';

import BirdForm from './BirdForm.svelte';
import { type Bird } from '../constants';

describe('BirdForm Component', () => {
	test('Form starts out disabled', async () => {
		const addBird = vi.fn();
		await render(BirdForm, { addBird });

		const submitButton = page.getByRole('button');
		expect(submitButton).toBeDisabled();
	});

	test('Can successfully submit a new bird', async () => {
		const mockAddBird = vi.fn();
		await render(BirdForm, { addBird: mockAddBird });

		const testName = 'Test Bird';
		const testSpecies = 'chicken';
		const isLaying = true;

		const submitButton = page.getByRole('button');
		await expect.element(submitButton).toBeDisabled();

		const nameInput = page.getByLabelText(/name/i);
		await nameInput.fill('Test Bird');

		const chickenRadioOption = page.getByRole('radio', { name: /chicken/i });
		await chickenRadioOption.click();

		const isLayingCheckbox = page.getByRole('checkbox');
		await isLayingCheckbox.click();

		await expect.element(submitButton).not.toBeDisabled();
		await submitButton.click();

		const submittedBird = mockAddBird.mock.lastCall?.[0] as Bird;
		expect(submittedBird.name).toBe(testName);
		expect(submittedBird.species).toBe(testSpecies);
		expect(submittedBird.isLaying).toBe(isLaying);
	});

	test('Resets form after submit', async () => {
		const mockAddBird = vi.fn();
		await render(BirdForm, { addBird: mockAddBird });

		const nameInput = page.getByLabelText(/name/i);
		await expect.element(nameInput).toHaveValue('');
		await nameInput.fill('Test Bird');
		await expect.element(nameInput).toHaveValue('Test Bird');

		const chickenRadioOption = page.getByRole('radio', { name: /chicken/i });
		await expect.element(chickenRadioOption).not.toBeChecked();
		await chickenRadioOption.click();
		await expect.element(chickenRadioOption).toBeChecked();

		const isLayingCheckbox = page.getByRole('checkbox');
		await expect.element(isLayingCheckbox).not.toBeChecked();
		await isLayingCheckbox.click();
		await expect.element(isLayingCheckbox).toBeChecked();

		const submitButton = page.getByRole('button');
		await submitButton.click();

		await expect.element(nameInput).toHaveValue('');
		await expect.element(chickenRadioOption).not.toBeChecked();
		await expect.element(nameInput).not.toBeChecked();
	});
});
