// Granbars regelverk (rev. 24). Ren JS uten React, delt av steg 2–4.

export const pw = (values) => values?.extras?.password ?? ''

export const normPw = (v) => v.toLocaleLowerCase('nb').replace(/[^\p{L}]/gu, '')

export const isPusVenn = (v) => normPw(v).includes('puspuspus')

const REINDEER = ['rudolf', 'rudolph', 'komet', 'amor', 'lynet', 'danser', 'dasher', 'dancer', 'prancer',
  'vixen', 'comet', 'cupid', 'donner', 'blitzen', 'blixen']

const isPrime = (n) => {
  if (n < 2) return false
  for (let d = 2; d * d <= n; d += 1) if (n % d === 0) return false
  return true
}

export const RULES = [
  'Passordet må ha minst 8 tegn.',
  'Passordet må inneholde et siffer.',
  'Passordet må inneholde en stor bokstav.',
  'Sifrene i passordet må til sammen bli 24. Julaften, selvfølgelig.',
  'Passordet må inneholde navnet på et av julenissens reinsdyr.',
  'Passordet kan ikke inneholde bokstaven E. Gunnar har fått nok av julE.',
  'Lengden på passordet må være et primtall.',
  'Passordet må inneholde sin egen lengde.',
  'Det finnes ingen regel 9.',
]

export function ruleChecks(v) {
  const lower = v.toLocaleLowerCase('nb')
  const digitSum = [...v].filter((c) => c >= '0' && c <= '9').reduce((sum, c) => sum + Number(c), 0)
  return [
    v.length >= 8,
    /\d/.test(v),
    /\p{Lu}/u.test(v),
    digitSum === 24,
    REINDEER.some((name) => lower.includes(name)),
    !/[eE]/.test(v),
    isPrime(v.length),
    v.includes(String(v.length)),
    true,
  ]
}

export function firstBroken(v) {
  const checks = ruleChecks(v)
  const index = checks.slice(0, 8).findIndex((ok) => !ok)
  return index === -1 ? 9 : index + 1
}

export const allRulesOk = (v) => ruleChecks(v).every(Boolean)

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

export function parseRoman(t) {
  const s = t.trim().toUpperCase()
  if (s === 'N' || s === 'NULLA') return 0
  for (let n = 1; n <= 100; n += 1) if (toRoman(n) === s) return n
  return null
}
