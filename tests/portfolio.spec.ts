import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  // Navigation should work even if the font CDN is unavailable.
  await page.route('https://fonts.cdnfonts.com/**', (route) => route.abort())
})

test('Escape closes the menu or section and returns focus to the menu button', async ({
  page,
  browserName,
}) => {
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Open menu' })
  await menu.press('Enter')
  const about = page.getByRole('button', { name: 'About' })
  await expect(about).toBeVisible()
  // macOS WebKit uses Option-Tab to include buttons in keyboard navigation.
  const optionTab = browserName === 'webkit' && process.platform === 'darwin'
  await page.keyboard.press(optionTab ? 'Alt+Tab' : 'Tab')
  await expect(about).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(page.locator('nav')).toHaveCount(0)

  await menu.press('Enter')
  await about.press('Enter')
  const heading = page.getByRole('heading', { name: 'About me' })
  await expect(heading).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(heading).toHaveCount(0)
})

test('landscape phones can reach the social links and all three projects', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  for (const name of ['LinkedIn', 'GitHub']) {
    await expect(page.getByRole('link', { name })).toBeInViewport({ ratio: 1 })
  }
  await page.getByRole('button', { name: 'Designs' }).click()
  for (const name of ['GoBirdie', 'Cellar50', 'Kontsaklubi']) {
    await expect(page.getByRole('link', { name })).toBeInViewport({ ratio: 1 })
  }
})

test('the chosen theme survives a reload', async ({ page }) => {
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Dark mode' })
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark')
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await page.reload()
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'light')
})
