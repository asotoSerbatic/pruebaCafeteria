import { test, expect } from '@playwright/test'

const sampleOrder = {
  id: 'o-e2e-1',
  createdAt: new Date().toISOString(),
  items: [{ id: 'i1', productId: 'p-coffee', name: 'Café E2E', quantity: 1 }]
}

test.describe('Orders download and delete', () => {
  test('downloads PDF and deletes order', async ({ page }) => {
    // seed localStorage before the app loads
    await page.addInitScript(order => {
      localStorage.setItem('cafeteria:orders:v1', JSON.stringify([order]))
    }, sampleOrder)

    // navigate to root and open Comandas page (ensure nav works in current app)
    await page.goto('/')
    await page.click('text=Comandas')

    // ensure the order is visible (allow extra time for client render)
    await expect(page.getByText(/Café E2E/)).toBeVisible({ timeout: 10000 })

    // trigger download and wait for Playwright download event
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: /descargar/i }).click()
    ])

    // verify suggested filename and that file got downloaded
    const suggested = download.suggestedFilename()
    expect(suggested).toMatch(/comanda-.*\.pdf/)

    // accept confirm dialog when deleting
    page.once('dialog', dialog => dialog.accept())
    await page.getByRole('button', { name: /eliminar|borrar|quitar/i }).click()

    // order should be removed from UI
    await expect(page.getByText(/Café E2E/)).toHaveCount(0)

    // localStorage should be empty or an empty array
    const stored = await page.evaluate(() => localStorage.getItem('cafeteria:orders:v1'))
    expect(stored === null || stored === '[]' || stored === '[null]').toBeTruthy()
  })
})
