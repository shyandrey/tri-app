import type { Race } from '../types/Race'

export function getMoscowDateISO() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Moscow',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

export const raceDatePendingLabel = 'Дата уточняется'

export function isUsableRaceDate(date?: string): date is string {
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false
  const parsed = new Date(date)
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date
}

type RaceDates = Pick<Race, 'dateISO' | 'dateEndISO' | 'professionalDates'>

// The event remains ongoing through its last verified professional race day.
// Keep the explicit event end when it extends beyond those professional days.
function getEventEndDate(race: RaceDates) {
  let end = isUsableRaceDate(race.dateEndISO) ? race.dateEndISO : race.dateISO
  for (const date of [race.professionalDates?.women, race.professionalDates?.men]) {
    if (isUsableRaceDate(date) && (!isUsableRaceDate(end) || date > end)) end = date
  }
  return end
}

const raceDateFormatters = new Map<string, Intl.DateTimeFormat>()

export function getRaceDateText(
  race: RaceDates,
  { locale = 'ru-RU', includeYear = false }: { locale?: string; includeYear?: boolean } = {},
) {
  const russian = new Intl.Locale(locale).language === 'ru'
  const start = isUsableRaceDate(race.dateISO) ? race.dateISO : undefined
  const end = isUsableRaceDate(race.dateEndISO) ? race.dateEndISO : undefined
  const first = start ?? end
  if (!first) return russian ? raceDatePendingLabel : 'Date to be confirmed'

  const eventEnd = getEventEndDate(race)
  const last = isUsableRaceDate(eventEnd) && eventEnd > first ? eventEnd : first
  const crossYear = first.slice(0, 4) !== last.slice(0, 4)
  const showYear = crossYear || (includeYear && !russian)
  const key = `${locale}/${showYear}`
  let formatter = raceDateFormatters.get(key)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, {
      day: 'numeric', month: 'long', timeZone: 'UTC', ...(showYear ? { year: 'numeric' } : {}),
    })
    raceDateFormatters.set(key, formatter)
  }

  const label = first === last
    ? formatter.format(new Date(first))
    : formatter.formatRange(new Date(first), new Date(last))
  if (!russian) return label

  const spaced = label.replace(/\s*–\s*/g, ' – ')
  return includeYear && !crossYear ? `${spaced} ${first.slice(0, 4)}` : spaced
}

export function isRaceFinished(race: Race, today = getMoscowDateISO()) {
  const last = getEventEndDate(race)
  return isUsableRaceDate(last) && last < today
}

export function isRaceUpcoming(race: Race) {
  return !isRaceFinished(race)
}

export function getRaceDayLabel(dateISO: string, today = getMoscowDateISO()) {
  if (!isUsableRaceDate(dateISO)) return null
  if (dateISO === today) return 'Сегодня!'
  const tomorrow = new Date(`${today}T00:00:00Z`)
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1)
  return dateISO === tomorrow.toISOString().slice(0, 10) ? 'Завтра' : 'Скоро'
}
