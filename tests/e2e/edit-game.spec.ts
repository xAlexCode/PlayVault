/** E2E-test för flödet "Redigera spel".
 * Testet skapar ett eget spel, öppnar och klickat på edit. 
 * Det kommer ändra betyget till 5 och spara, sedan kontrollera att användaren kommer tillbaka till detaljsidan och ser det nya betyget.
 * Testet skapar ett eget spel så det inte ändrar de riktiga.
 */

import {test, expect} from '@playwright/test'

test('user can edit the rating of a game', async ({ page }) => {
    const title = `E2E Hollow Knight ${Date.now()}`;

    // först skapa ett spel att redigera
    await page.goto('/games/new');
    await page.getByLabel('Title').fill(title);
    await page.getByLabel('Platform').fill('Nintendo Switch');
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page).toHaveURL('/games');

    // Öppna spelet och gå till redigering
    const card = page.locator('.game-card', { hasText: title });
    await card.getByRole('link', { name: 'View Game' }).click();
    await page.getByRole('link', { name: 'Edit' }).click();

    // Ändra betyget och spara
    await page.getByLabel('Rating').selectOption('5');
    await page.getByRole('button', { name: 'Save' }).click();

    // Kontrollera att betyget har ändrats
    await expect(page.getByRole('heading', { name: title })).toBeVisible();
    await expect(page.getByText('Rating: 5', { exact: true })).toBeVisible();

});