/** E2E-test för flödet "Visa spel".
 * Testet öppnar ett befintligt spel (Stardew Valley) via "View Game"
 * och kontrollerar att detaljsidan visar titel och status i läsbar form
 * ("Completed", som i filterknapparna).
 */

import { test, expect } from '@playwright/test';

test('user can view details of a game', async ({ page }) => {
  await page.goto('/games');

  const card = page.locator('.game-card', { hasText: 'Stardew Valley' });
  await card.getByRole('link', { name: 'View Game' }).click();

  await expect(page.getByRole('heading', { name: 'Stardew Valley' })).toBeVisible();
  await expect(page.getByText('Status: Completed', { exact: true })).toBeVisible();
});
