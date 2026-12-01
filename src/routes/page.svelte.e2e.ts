import { expect, test } from '@playwright/test';

test('Has form in page', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'Add Bird' })).toBeVisible();
});

test('Can add a bird in the form and then find it in the table', async ({ page }) => {
	await page.goto('/');

	await page.getByLabel('Name').fill('Big Bird');
	await page.getByLabel('Chicken').check();
	await page.getByLabel('Laying').check();

	await page.getByRole('button', { name: 'Add Bird' }).click();

	await expect(page.getByRole('cell', { name: 'Big Bird' })).toBeVisible();
});
