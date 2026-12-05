import { expect, type Page, test } from "@playwright/test";

async function redeemFirst(page: Page) {
  await page.getByRole("button", { name: "Día 1, disponible" }).click();
  await page.getByRole("button", { name: "Canjear cupón" }).click();
  await expect(page.getByText("Canjeado", { exact: true })).toBeVisible();
}

test("un canje se conserva al recargar y deja el siguiente en espera", async ({
  page,
}) => {
  await page.goto("/");
  await redeemFirst(page);
  await page.reload();
  await expect(page.getByRole("button", { name: "Día 1, canjeado" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Día 2, en espera" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Día 3, bloqueado" })).toBeDisabled();
});

test("el siguiente cupón se habilita a las 24 horas", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  await redeemFirst(page);
  await page.getByRole("button", { name: "Cerrar" }).click();
  await page.clock.fastForward("23:59:00");
  await expect(page.getByRole("button", { name: "Día 2, en espera" })).toBeVisible();
  await page.clock.fastForward("01:02");
  await expect(page.getByRole("button", { name: "Día 2, disponible" })).toBeVisible();
});

test("la portada publica canonical y datos estructurados", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Calendario de adviento",
  );
  await expect(page.getByText("Feliz Aniversario")).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
});

test("una ruta inexistente muestra la página 404", async ({ page }) => {
  const response = await page.goto("/no-existe/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Página no encontrada" })).toBeVisible();
});

test("la música de fondo se publica", async ({ page, request }) => {
  for (const file of ["deck-the-halls.ogg", "deck-the-halls.mp3"]) {
    expect((await request.get(`/audio/${file}`)).status()).toBe(200);
  }
  await page.goto("/");
  await expect(page.locator("audio[loop] source")).toHaveCount(2);
});
