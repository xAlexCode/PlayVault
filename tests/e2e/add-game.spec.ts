/** E2E-test för flödet "New game"
 * Testet fyller i formuläret på /games/new och sparar och kontrollerar att användaren skickas till /games och att spelet syns i listan.
**/ 

import {test, expect} from '@playwright/test'

test('user can add a new game', async ({ page }) => { 
    const title = `E2E Hades ${Date.now()}`; // ger ett unikt namn

    await page.goto('/games/new');
    await page.getByLabel('Title').fill(title);
    await page.getByLabel('Platform').fill('PC');
    await page.getByRole('button', { name: 'Save' }).click();

    await expect(page).toHaveURL('/games');
    await expect(page.getByRole('heading', { name: title })).toBeVisible();
});
