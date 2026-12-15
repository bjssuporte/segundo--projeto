import { expect, test } from '@playwright/test';

test('opens the home page at the root and shows the desktop menu', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page).toHaveURL('/page/home');
  await expect(page.locator('ion-menu').getByRole('link', { name: 'Início' })).toBeVisible();
  await page.getByRole('link', { name: 'Login' }).click();
  await expect(page).toHaveURL('/login');
  await expect(page.getByRole('button', { name: 'Logar' })).toBeVisible();
  await expect(page.locator('ion-menu')).toBeHidden();
});

test('opens registration from login and returns with Voltar', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('link', { name: 'Cadastrar' }).click();
  await expect(page).toHaveURL('/register');
  await expect(page.getByPlaceholder('Nome', { exact: true })).toBeVisible();
  await expect(page.locator('ion-menu')).toBeHidden();
  await page.getByText('Voltar', { exact: true }).click();
  await expect(page).toHaveURL('/login');
  await expect(page.getByRole('button', { name: 'Logar' })).toBeVisible();
});

test('validates registration before going to the home page', async ({ page }) => {
  await page.goto('/register');
  const submit = page.getByRole('button', { name: 'Cadastrar' });
  const message = page.getByRole('alert');
  const requiredFieldsMessage = 'Informe nome, e-mail válido e senha de pelo menos 8 caracteres.';

  await submit.click();
  await expect(message).toHaveText(requiredFieldsMessage);
  await page.getByPlaceholder('Nome', { exact: true }).fill('Ana Silva');
  await page.getByPlaceholder('E-mail', { exact: true }).fill('email-invalido');
  await page.getByPlaceholder('Senha', { exact: true }).fill('senha12345');
  await page.getByPlaceholder('Confirmar Senha', { exact: true }).fill('senha12345');
  await submit.click();
  await expect(message).toHaveText(requiredFieldsMessage);

  await page.getByPlaceholder('E-mail', { exact: true }).fill('ana@example.com');
  await page.getByPlaceholder('Senha', { exact: true }).fill('curta');
  await page.getByPlaceholder('Confirmar Senha', { exact: true }).fill('curta');
  await submit.click();
  await expect(message).toHaveText(requiredFieldsMessage);

  await page.getByPlaceholder('Senha', { exact: true }).fill('senha12345');
  await submit.click();
  await expect(message).toHaveText('As senhas precisam ser iguais.');
  await page.getByPlaceholder('Confirmar Senha', { exact: true }).fill('senha12345');
  await submit.click();
  await expect(page).toHaveURL('/page/home');
});

test('the academic login opens the home page and its menu', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('button', { name: 'Logar' }).click();
  await expect(page).toHaveURL('/page/home');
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
  await expect(page).toHaveURL('/page/home');
  await expect(
    page.locator('ion-router-outlet > .ion-page:not(.ion-page-hidden) ion-toolbar ion-title').first(),
  ).toHaveText('Início');
});

test('redirects unknown URLs and the previous home URL to the home page', async ({ page }) => {
  await page.goto('/nao-existe');
  await expect(page).toHaveURL('/page/home');
  await expect(page.getByRole('link', { name: 'Login' })).toBeVisible();
  await page.goto('/home');
  await expect(page).toHaveURL('/page/home');
  await expect(page.getByRole('link', { name: 'Login' })).toBeVisible();
});
