import { getRaceDayLabel, isUsableRaceDate } from '../utils/raceDate'
import type { HomeRace } from '../utils/homeRacePresentation'

// Presentation only: shared date labels and carousel selection stay independent.
export function nearestUpcomingEdition(races: HomeRace[], today: string) {
  return races.filter(race => isUsableRaceDate(race.dateISO) && race.dateISO >= today)
    .reduce<HomeRace | undefined>((first, race) => !first || race.dateISO < first.dateISO ? race : first, undefined)?.editionId
}

export function showcaseDayLabel(race: HomeRace, today: string, nearest?: string) {
  const label = getRaceDayLabel(race.dateISO, today)
  return label === 'Скоро' && race.editionId === nearest ? 'Следующая' : label
}
