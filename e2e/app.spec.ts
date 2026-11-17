import { expect, test } from '@playwright/test';

test('opens login at the root without the side menu', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page).toHaveURL('/login');
  await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
  await expect(page.locator('ion-menu')).toBeHidden();
});

test('the academic login opens the home page and its menu', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page).toHaveURL('/home');
  await expect(
    page.locator('ion-router-outlet > .ion-page:not(.ion-page-hidden) ion-toolbar ion-title').first(),
  ).toHaveText('Início');
  await page.getByRole('button', { name: 'menu' }).click();
  await expect(page.locator('ion-menu').getByRole('link', { name: 'Início' })).toBeVisible();
});

test('opens the loader as an Ionic page without the side menu', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/loader');
  await expect(page.getByRole('status', { name: 'Carregando' })).toBeVisible();
  await expect(page.locator('ion-menu')).toBeHidden();
});

test('opens named pages and navigates home through the menu', async ({ page }) => {
  await page.goto('/page/Exemplo');
  await expect(
    page.locator('ion-router-outlet > .ion-page:not(.ion-page-hidden) ion-toolbar ion-title').first(),
  ).toHaveText('Exemplo');
  await page.getByRole('button', { name: 'menu' }).click();
  await page.getByRole('link', { name: 'Início' }).click();
  await expect(page).toHaveURL('/home');
  await expect(
    page.locator('ion-router-outlet > .ion-page:not(.ion-page-hidden) ion-toolbar ion-title').first(),
  ).toHaveText('Início');
});

test('redirects unknown URLs to login', async ({ page }) => {
  await page.goto('/nao-existe');
  await expect(page).toHaveURL('/login');
  await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
});
