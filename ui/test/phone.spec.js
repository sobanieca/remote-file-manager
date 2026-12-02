import { expect, test } from 'imp/test'

test('fits the app bar into a phone screen', async ({ page }) => {
  await page.setViewport({ width: 360, height: 760 })
  await page.waitForSelector('rfm-entry-name[data-path="README.md"]')
  await page.waitForSelector('rfm-branch-menu >>> imp-button')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toEqual(360)
  await expect(page).toHaveAccessibleControls()
})

test('names the branch of the compact branch button', async ({ page }) => {
  const label = await page.$eval('rfm-branch-menu >>> button', (node) =>
    node.getAttribute('aria-label'),
  )
  expect(label).toEqual('Branch feature/mobile-layout-fix, 5 changes, git status')
})

test('shows the branch name again on a wide screen', async ({ page }) => {
  await page.setViewport({ width: 1280, height: 800 })
  await page.waitForSelector('rfm-branch-menu >>> ::-p-text(feature/mobile-layout-fix)')
})
