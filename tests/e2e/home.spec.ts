// test för att se att playwright fungerar som den ska som ett första test som inte tillhör uppgiften i sig.

import {test, expect} from '@playwright/test'

test('home page show welcome heading', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Welcome to PlayVault' })).toBeVisible();
});