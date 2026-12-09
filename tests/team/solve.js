// Løsningsadapteren følger den ærlige veien gjennom Granbars regelverk.
// Bare vanlige synlige handlinger: fyll, klikk og musedrag. Ingen appimport eller tilstandsendrende evaluate.
import { expect } from '@playwright/test'

export const HONEST_PASSWORD = 'Rudolf13992!!'

const ROMAN = [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]
export function toRoman(n) {
  if (n === 0) return 'N'
  let rest = n
  let out = ''
  for (const [value, symbol] of ROMAN) {
    while (rest >= value) { out += symbol; rest -= value }
  }
  return out
}
export const reverse = (s) => [...s].reverse().join('')

export async function completeDetails(page, data) {
  await page.getByRole('textbox', { name: 'Navnet ditt', exact: true }).fill(data.name)
  await page.getByRole('textbox', { name: 'Hva tar du med til gildet?', exact: true }).fill(data.contribution)
  await page.getByRole('textbox', { name: 'Ditt dørpassord', exact: true }).fill(HONEST_PASSWORD)
  await page.getByRole('button', { name: 'Videre til julestemningen', exact: true }).click()
}

export async function completeMood(page, data) {
  const roman = toRoman(data.mood)
  await page.getByRole('textbox', { name: 'Julestemning i romertall', exact: true }).fill(roman)
  await page.getByRole('textbox', { name: 'Bekreft baklengs', exact: true }).fill(reverse(roman))
  await page.getByRole('button', { name: 'Videre til bordet', exact: true }).click()
}

export async function dragPusToBasket(page) {
  const cat = page.getByRole('img', { name: 'Katten Pus', exact: true })
  const basket = page.getByRole('img', { name: 'Kattekurv', exact: true })
  await basket.scrollIntoViewIfNeeded()
  const from = await cat.boundingBox()
  const to = await basket.boundingBox()
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
  await page.mouse.down()
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 12 })
  await page.mouse.up()
  await expect(cat).toHaveAttribute('data-pus', 'basket')
}

export async function completeSeat(page, data) {
  const seat = page.getByRole('button', { name: `Plass ${data.seat}`, exact: true })
  await seat.click()
  const cat = page.getByRole('img', { name: 'Katten Pus', exact: true })
  await expect(cat).toBeVisible()
  if (await cat.getAttribute('data-pus') !== 'basket') await dragPusToBasket(page)
  await seat.click()
  await expect(seat).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Bekreft påmelding', exact: true }).click()
  await page.getByRole('button', { name: 'Ja, dessverre', exact: true }).click()
}
