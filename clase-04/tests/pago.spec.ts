import { test, expect } from '@playwright/test';

// Casos: casos/pago.md · Demo: https://minimoda-navy.vercel.app/checkout
// Datos sintéticos, sin datos reales de pago.

test('PAGO-01 compra con datos válidos muestra la compra confirmada', async ({ page }) => {
  // Precondición: un producto en el carrito (Body Manga Larga Estrellitas).
  await page.goto('https://minimoda-navy.vercel.app/tienda');
  await page
    .getByRole('article')
    .filter({ has: page.getByRole('heading', { name: 'Body Manga Larga Estrellitas' }) })
    .getByRole('button', { name: 'Agregar al carrito' })
    .click();

  await page.goto('https://minimoda-navy.vercel.app/checkout');

  // Datos válidos de base.
  await page.getByLabel('Nombre').fill('Ana López');
  await page.getByLabel('Dirección').fill('Calle Falsa 123');
  await page.getByLabel('Email').fill('ana.lopez@example.com');
  await page.getByLabel('País de envío').selectOption({ label: 'Argentina' });
  await page.getByLabel('Número de tarjeta').fill('4111111111111123');
  await page.getByLabel('Vencimiento (MM/AA)').fill('08/28');
  await page.getByLabel('CVV').fill('123');

  await page.getByRole('button', { name: 'Confirmar compra' }).click();

  // El mensaje aparece como role="status" (observado). El número de orden cambia en
  // cada compra: se valida el formato MM-…, no un valor fijo.
  const confirmacion = page.getByRole('status').filter({ hasText: 'Compra confirmada' });
  await expect(confirmacion).toBeVisible();
  await expect(confirmacion).toContainText(
    // \s: la demo usa espacio de no separación (U+00A0) entre "$" y "3.500".
    /Compra confirmada\. Orden MM-\w+\. Envío a Argentina: \$\s3\.500\./,
  );
});

test('PAGO-02 CVV de 2 dígitos muestra error y no confirma la compra', async ({ page }) => {
  // Precondición: un producto en el carrito (Body Manga Larga Estrellitas).
  await page.goto('https://minimoda-navy.vercel.app/tienda');
  await page
    .getByRole('article')
    .filter({ has: page.getByRole('heading', { name: 'Body Manga Larga Estrellitas' }) })
    .getByRole('button', { name: 'Agregar al carrito' })
    .click();

  await page.goto('https://minimoda-navy.vercel.app/checkout');

  // Datos válidos de base, salvo CVV inválido.
  await page.getByLabel('Nombre').fill('Ana López');
  await page.getByLabel('Dirección').fill('Calle Falsa 123');
  await page.getByLabel('Email').fill('ana.lopez@example.com');
  await page.getByLabel('País de envío').selectOption({ label: 'Argentina' });
  await page.getByLabel('Número de tarjeta').fill('4111111111111123');
  await page.getByLabel('Vencimiento (MM/AA)').fill('08/28');
  await page.getByLabel('CVV').fill('12');

  await page.getByRole('button', { name: 'Confirmar compra' }).click();

  // Ambos mensajes tienen role="alert" (observado en el inspector). Se distinguen por texto.
  // La posición "debajo del CVV" / "arriba del formulario" no se comprueba.
  await expect(
    page.getByRole('alert').filter({ hasText: 'El CVV debe tener 3 o 4 dígitos.' }),
  ).toBeVisible();
  await expect(
    page.getByRole('alert').filter({ hasText: 'Revisá los campos marcados.' }),
  ).toBeVisible();

  // El campo CVV queda marcado como inválido (aria-invalid="true", observado en el inspector).
  await expect(page.getByLabel('CVV')).toHaveAttribute('aria-invalid', 'true');

  // Sigue en el checkout y no hay compra confirmada.
  await expect(page).toHaveURL(/\/checkout\/?$/);
  await expect(page.getByRole('status').filter({ hasText: 'Compra confirmada' })).toHaveCount(0);
});
