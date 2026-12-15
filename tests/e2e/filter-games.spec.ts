/** E2E test för flödet "Filter games"
 * Testet går till /games, klickar på filterknappen "Completed" och kontrollerar att filtret läggs i adressen (?status=completed)
 * Kollar även att knappen blir inaktiverad så användaren ser vilket filter som är aktivt
 */

import {test, expect} from '@playwright/test'

test('user can filter games by status', async ({ page }) => {
    await page.goto('/games');

    // Från början är All valt
    await expect(page.getByRole('button', { name: 'All' })).toBeDisabled();

    await page.getByRole('button', { name: 'Completed' }).click();

    await expect(page).toHaveURL('/games?status=completed');
    await expect(page.getByRole('button', { name: 'Completed' })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'All' })).toBeEnabled();
});