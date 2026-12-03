import type { RaceGender } from '../types/Race'

export function normalizeRaceGender(gender?: RaceGender): RaceGender {
  return gender ?? 'ALL'
}

export function getRaceGenderLabel(gender: RaceGender = 'ALL') {
  if (gender === 'WPRO') return 'WOMEN'
  if (gender === 'MPRO') return 'MEN'
  return null
}
