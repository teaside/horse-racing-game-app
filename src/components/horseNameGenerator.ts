const adjectives = [
  'Swift',
  'Brave',
  'Mighty',
  'Silent',
  'Thunder',
  'Flying',
  'Stormy',
  'Rapid',
  'Fierce',
  'Golden',
]
const nouns = [
  'Shadow',
  'Spirit',
  'Blaze',
  'Comet',
  'Lightning',
  'Arrow',
  'Rocket',
  'Wind',
  'Fire',
  'Bolt',
]

function getUniqueHorseNames(limit: number = 20): string[] {
  const total = adjectives.length * nouns.length
  if (limit > total) throw new Error(`Maximum ${total} combinations`)

  const names = new Set<string>()
  let attempts = 0
  const maxAttempts = limit * 10 // Prevent infinite loop

  while (names.size < limit && attempts < maxAttempts) {
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)]
    const noun = nouns[Math.floor(Math.random() * nouns.length)]
    names.add(`${adj} ${noun}`)
    attempts++
  }

  if (attempts >= maxAttempts) {
    console.warn(`Could not generate ${limit} unique names after ${maxAttempts} attempts`)
  }

  return [...names]
}

export { getUniqueHorseNames }
