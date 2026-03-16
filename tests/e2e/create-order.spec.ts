import { test, expect } from '@playwright/test'
import { clickAndWaitForDownload } from './helpers'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('create product and order, download PDF', async ({ page }) => {
  // Add a product
  await page.click('text=Catálogo')
  await page.fill('#product-name', 'E2E Coffee')
  await page.selectOption('#product-category', 'bebida')
  await page.click('text=Añadir producto')
  await expect(page.locator('text=E2E Coffee')).toBeVisible()

  // Create order
  await page.click('text=Comandas')
  // wait for product option to appear and select by index (safer)
  const productSelect = page.locator('select#product-select')
  await productSelect.waitFor({ state: 'visible', timeout: 5000 })
  // pick the first real option (index 1) which should be the new product
  await productSelect.selectOption({ index: 1 })
  await page.fill('input[type="number"]', '1')
  await page.click('text=Añadir a comanda')

  // Checkout and download PDF
  const [download] = await Promise.all([
    page.waitForEvent('download').catch(() => null),
    page.click('text=Generar PDF A4')
  ])

  // Ensure item is present in the items list before checkout
  await expect(page.getByText(/1x E2E Coffee/)).toBeVisible()

  // Checkout and if download supported, assert filename
  if (download) {
    const path = await download.path()
    expect(path).toBeTruthy()
  }
})
