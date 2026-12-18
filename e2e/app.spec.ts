import { expect, test } from '@playwright/test';

test('shows all pages in the desktop menu and highlights the current page', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page).toHaveURL('/page/home');
  const menu = page.locator('ion-menu');

  await expect(menu.locator('ion-label')).toHaveText([
    'Início', 'Login', 'Cadastro', 'Cadastrados', 'Carregando', 'Teste',
  ]);

  await menu.getByRole('link', { name: 'Login', exact: true }).click();
  await expect(page).toHaveURL('/login');
  await expect(page.getByRole('button', { name: 'Logar' })).toBeVisible();
  await expect(menu.locator('ion-item[aria-current="page"]')).toHaveText('Login');
});

test('opens registration from login and returns through the mobile menu', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('link', { name: 'Cadastrar' }).click();
  await expect(page).toHaveURL('/register');
  await expect(page.getByPlaceholder('Insira o seu nome', { exact: true })).toBeVisible();

  const menu = page.locator('ion-menu');
  const registrationHeader = page.getByRole('banner').filter({ hasText: 'Cadastro' });
  await registrationHeader.getByRole('button', { name: 'menu' }).click();
  await menu.getByRole('link', { name: 'Login', exact: true }).click();
  await expect(page).toHaveURL('/login');
  await expect(menu).toBeHidden();
  await expect(page.getByRole('button', { name: 'Logar' })).toBeVisible();
});

test('validates matching passwords and opens the saved registration', async ({ page }) => {
  await page.goto('/register');
  await page.getByPlaceholder('Insira o seu nome').fill('Ana Silva');
  await page.getByPlaceholder('Insira o seu e-mail').fill('ana@example.com');
  await page.getByPlaceholder('Insira o seu telefone').fill('11988887777');
  await page.getByPlaceholder('Insira a sua senha').fill('senha12345');
  await page.getByPlaceholder('Confirme a sua senha').fill('senha-diferente');

  const submit = page.getByRole('button', { name: 'Confirma', exact: true });
  await submit.click();
  await expect(page.getByText('As senhas não coincidem.')).toBeVisible();
  await expect(page).toHaveURL('/register');

  await page.getByPlaceholder('Confirme a sua senha').fill('senha12345');
  await submit.click();
  await expect(page).toHaveURL('/cadastrados');
  await expect(page.getByText('Ana Silva', { exact: true })).toBeVisible();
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

test('opens and closes the mobile menu when navigating between pages', async ({ page }) => {
  await page.goto('/page/home');
  const menu = page.locator('ion-menu');
  await expect(menu).toBeHidden();

  for (const [title, path] of [
    ['Login', '/login'],
    ['Cadastro', '/register'],
    ['Cadastrados', '/cadastrados'],
    ['Carregando', '/loader'],
    ['Teste', '/teste'],
    ['Início', '/page/home'],
  ]) {
    await page.getByRole('button', { name: 'menu' }).click();
    await menu.getByRole('link', { name: title, exact: true }).click();
    await expect(page).toHaveURL(path);
    await expect(menu).toBeHidden();
    await expect(
      page.locator('ion-router-outlet > .ion-page:not(.ion-page-hidden) ion-toolbar ion-title').first(),
    ).toHaveText(title);
  }
});

test('opens named pages and navigates home through the menu', async ({ page }) => {
  await page.goto('/page/Exemplo');
  await expect(
    page.locator('ion-router-outlet > .ion-page:not(.ion-page-hidden) ion-toolbar ion-title').first(),
  ).toHaveText('Exemplo');
  await page.getByRole('button', { name: 'menu' }).click();
  await page.locator('ion-menu').getByRole('link', { name: 'Início' }).click();
  await expect(page).toHaveURL('/page/home');
  await expect(
    page.locator('ion-router-outlet > .ion-page:not(.ion-page-hidden) ion-toolbar ion-title').first(),
  ).toHaveText('Início');
});

test('redirects unknown URLs and the previous home URL to the home page', async ({ page }) => {
  await page.goto('/nao-existe');
  await expect(page).toHaveURL('/page/home');
  await expect(page.locator('ion-router-outlet').getByRole('link', { name: 'Login' })).toBeVisible();
  await page.goto('/home');
  await expect(page).toHaveURL('/page/home');
});
