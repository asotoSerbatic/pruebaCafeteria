import type { Page } from '@playwright/test'

export async function seedLocalStorage(page: Page, key: string, value: unknown) {
  // Add an initialization script so localStorage is seeded before any script runs
  await page.addInitScript(([k, v]) => {
    localStorage.setItem(k, JSON.stringify(v))
  }, [key, value])
}

export async function clickAndWaitForDownload(page: Page, selector: string) {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.click(selector)
  ])
  return download
}
