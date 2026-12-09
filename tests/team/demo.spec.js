// Demoveien fra specen (manus B): Pus-veien gjennom alle fem steg, uten drag.
import { expect, test } from '@playwright/test'

const status = (page, text) => page.getByRole('status').filter({ hasText: text })

for (const width of [1280, 360]) {
  test(`demoveien med puspuspus virker ved ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    await page.getByRole('button', { name: 'Meld dere på', exact: true }).click()

    await page.getByRole('textbox', { name: 'Navnet ditt', exact: true }).fill('Demo Dagny')
    await page.getByRole('textbox', { name: 'Hva tar du med til gildet?', exact: true }).fill('Kransekake')
    const password = page.getByRole('textbox', { name: 'Ditt dørpassord', exact: true })
    await password.fill('Rudolf996')
    await expect(page.locator('[data-rule="7"]')).toHaveAttribute('data-ok', 'false')
    await page.getByRole('button', { name: 'Videre til julestemningen', exact: true }).click()
    await expect(page.getByRole('alert')).toContainText('bryter regel 7')
    await expect(page.getByTestId('flow-step')).toHaveAttribute('data-step', '2')
    await password.fill('Rudolf996puspuspus')
    await expect(status(page, 'Regel 0')).toBeVisible()
    await page.getByRole('button', { name: 'Videre til julestemningen', exact: true }).click()

    await expect(page.getByTestId('flow-step')).toHaveAttribute('data-step', '3')
    await expect(page.getByRole('textbox', { name: 'Bekreft baklengs', exact: true })).toHaveCount(0)
    await expect(page.getByRole('textbox', { name: 'Julestemning i romertall', exact: true })).toHaveValue('L')
    await page.getByRole('button', { name: 'Videre til bordet', exact: true }).click()

    await expect(page.getByTestId('flow-step')).toHaveAttribute('data-step', '4')
    const cat = page.getByRole('img', { name: 'Katten Pus', exact: true })
    await expect(cat).toHaveAttribute('data-pus', 'basket')
    await cat.click()
    await expect(status(page, 'Prrr.')).toBeVisible()
    await page.getByRole('button', { name: 'Plass 5', exact: true }).click()
    await expect(page.getByRole('button', { name: 'Plass 5', exact: true })).toHaveAttribute('aria-pressed', 'true')
    await page.getByRole('button', { name: 'Bekreft påmelding', exact: true }).click()
    await expect(page.getByRole('dialog')).toBeInViewport()
    await page.getByRole('button', { name: 'Ja, dessverre', exact: true }).click()

    await expect(page.getByTestId('flow-step')).toHaveAttribute('data-step', '5')
    await expect(page.getByTestId('confirmation-name')).toHaveText('Demo Dagny')
    await expect(page.getByTestId('confirmation-contribution')).toHaveText('Kransekake')
    await expect(page.getByTestId('confirmation-mood')).toHaveText('50 / 100')
    await expect(page.getByTestId('confirmation-seat')).toHaveText('Plass 5')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)

    await page.getByRole('button', { name: 'Endre opplysninger', exact: true }).click()
    await page.getByRole('textbox', { name: 'Navnet ditt', exact: true }).fill('Demo Dagny Endret')
    await expect(password).toHaveValue('Rudolf996puspuspus')
    await page.getByRole('button', { name: 'Videre til julestemningen', exact: true }).click()
    await expect(page.getByRole('textbox', { name: 'Julestemning i romertall', exact: true })).toHaveValue('L')
    await page.getByRole('button', { name: 'Videre til bordet', exact: true }).click()
    await page.getByRole('button', { name: 'Plass 8', exact: true }).click()
    await page.getByRole('button', { name: 'Bekreft påmelding', exact: true }).click()
    await page.getByRole('button', { name: 'Ja, dessverre', exact: true }).click()
    await expect(page.getByTestId('confirmation-name')).toHaveText('Demo Dagny Endret')
    await expect(page.getByTestId('confirmation-mood')).toHaveText('50 / 100')
    await expect(page.getByTestId('confirmation-seat')).toHaveText('Plass 8')
  })
}
