const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/formCadastro/index.html')
});

// Teste 1: Carregamento inicial
test('Carregamento inicial mostra os elementos do formulário', async ({ page }) => {
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('#name')).toBeVisible();
  await expect(page.locator('#email')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();
  await expect(page.locator('button[type="submit"]')).toBeVisible();
});

// Teste 2: Campos obrigatórios
test('Mostrar erro se tentar enviar sem preencher os campos', async ({ page }) => {
  await page.click('#send');
  await expect(page.locator('#error-message')).toBeVisible();
});

// Teste 3: Cadastro bem-sucedido
test('Cadastrar usuário corretamente', async ({ page }) => {
  await page.fill('#name', 'Maria');
  await page.fill('#email', 'maria@gmail.com');
  await page.fill('#password', '123456');

  await page.click('button[type="submit"]');

  const lista = page.locator('#user-list li');
  await expect(lista).toHaveCount(1);
  await expect(lista.nth(0)).toContainText('Maria');
});

// Teste 4: Impedir cadastros duplicados
test('Não permitir cadastro duplicado', async ({ page }) => {
  // Primeiro cadastro
  await page.fill('#name', 'Ana');
  await page.fill('#email', 'ana@gmail.com');
  await page.fill('#password', '123');
  await page.click('button[type="submit"]');

  // Tentativa duplicada
  await page.fill('#name', 'Ana');
  await page.fill('#email', 'ana@gmail.com');
  await page.fill('#password', '123');
  await page.click('button[type="submit"]');

  const lista = page.locator('#user-list li');
  await expect(lista).toHaveCount(1);
});

// Teste 5: Limpar lista
test('Limpar lista deixa lista vazia', async ({ page }) => {
  // Cadastra 1
  await page.fill('#name', 'João');
  await page.fill('#email', 'joao@gmail.com');
  await page.fill('#password', '123');
  await page.click('button[type="submit"]');

  // Limpa
  await page.click('#clear-list');

  const lista = page.locator('#user-list li');
  await expect(lista).toHaveCount(0);
});
