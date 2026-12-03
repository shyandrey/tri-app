import test from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {createServer} from 'vite'

const server = await createServer({mode: 'season2027-preview', server: {middlewareMode: true, watch: null, hmr: false}, appType: 'custom', logLevel: 'silent'})
const [dates, genders, standings, navigation, rankings, cards] = await Promise.all([
  '/src/utils/raceDate.ts', '/src/utils/raceGender.ts', '/src/data/officialStandings/index.ts',
  '/src/navigation/usePageState.ts', '/src/pages/OfficialRankingsPage.tsx', '/src/components/RaceCard.tsx',
].map(module => server.ssrLoadModule(module)))
await server.close()

test('usable dates show actual ranges independently of provenance', () => {
  const race = {date: '20 – 21 марта', dateISO: '2027-03-20', dateEndISO: '2027-03-21', dateKind: 'event_weekend_provisional'}
  assert.equal(dates.getRaceDateText(race), '20 – 21 марта')
  assert.equal(dates.getRaceDayLabel(race.dateISO, '2027-03-18'), 'Скоро')
  assert.equal(dates.getRaceDayLabel(race.dateISO, '2027-03-19'), 'Завтра')
  assert.equal(dates.getRaceDayLabel(race.dateISO, '2027-03-20'), 'Сегодня!')
  assert.equal(dates.isRaceFinished(race, '2027-03-21'), false)
  assert.equal(dates.isRaceFinished(race, '2027-03-22'), true)
  assert.equal(race.dateKind, 'event_weekend_provisional')
  assert.equal(dates.getRaceDateText({...race, date: ''}), '20 – 21 марта')
})

test('undated and invalid events use clarification and no relative date label', () => {
  for (const dateISO of ['', '2027-02-29', 'TBD']) {
    const date = dates.getRaceDateText({date: '', dateISO})
    assert.equal(date, 'Дата уточняется')
    assert.equal(dates.getRaceDayLabel(dateISO, '2027-03-18'), null)
    assert.equal(dates.isRaceFinished({dateISO}, '2027-03-18'), false)
    const html = renderToStaticMarkup(createElement(cards.default, {
      distance: 'T100', name: 'Test fixture', series: 'Triathlon World Tour', date, gender: 'UNKNOWN',
    }))
    assert.match(html, /Дата уточняется/)
    assert.doesNotMatch(html, /Категории уточняются|race-card__gender/)
  }
})

test('unknown gender retains its source value and has the same badge behavior as ALL', () => {
  assert.equal(genders.normalizeRaceGender('UNKNOWN'), 'UNKNOWN')
  for (const gender of ['UNKNOWN', 'ALL', 'WPRO+MPRO', undefined]) assert.equal(genders.getRaceGenderLabel(gender), null)
  assert.equal(genders.getRaceGenderLabel('MPRO'), 'MEN')
  assert.equal(genders.getRaceGenderLabel('WPRO'), 'WOMEN')
})

test('published standings transition independently for each series and gender without using the clock', () => {
  const series = ['IRONMAN_PRO_SERIES', 'T100']
  const {officialStandings, resolveStandingSeason} = standings
  const fixture = (key, gender, rows) => ({series: key, gender, seasonYear: 2027, rows})
  const tables = [...officialStandings,
    fixture(series[0], 'W', [{officialPoints: 123}]),
    fixture(series[1], 'M', [{officialPoints: 456}]),
    fixture(series[1], 'W', []),
  ]
  for (const [key, gender, expected] of [[series[0], 'M', 2026], [series[0], 'W', 2027], [series[1], 'M', 2027], [series[1], 'W', 2026]]) {
    assert.equal(resolveStandingSeason(officialStandings, 2027, key, gender, 0), 2026)
    assert.equal(resolveStandingSeason(tables, 2027, key, gender, 0), expected)
    assert.equal(resolveStandingSeason(tables, 2026, key, gender, 0), 2026)
    assert.equal(resolveStandingSeason(tables, 2027, key, gender, 2025), 2025)
    assert.equal(resolveStandingSeason(officialStandings, 2026, key, gender, 2027), 2027)
  }
})

test('manual 2027 standings show the valid empty state without athlete rows', () => {
  for (const series of ['IRONMAN_PRO_SERIES', 'T100']) {
    const value = {current: {ui: {officialStandings: {series, gender: 'M', season: 2027}}}}
    const page = createElement(rankings.default, {athletes: []})
    const html = renderToStaticMarkup(createElement(navigation.NavigationContext.Provider, {value}, page))
    assert.match(html, /Рейтинг обновится после первой гонки и публикации официальных очков\./)
    assert.doesNotMatch(html, /data-athlete-id=/)
    assert.match(html, new RegExp('data-series="' + series + '"'))
  }
})

test('compact dates preserve month, year and locale boundaries', () => {
  const format = (dateISO, dateEndISO, options) => dates.getRaceDateText({dateISO, dateEndISO}, options)
  assert.equal(format('2027-03-06', '2027-03-06'), '6 марта')
  assert.equal(format('2027-03-20', '2027-03-23'), '20 – 23 марта')
  assert.equal(format('2027-04-30', '2027-05-01'), '30 апреля – 1 мая')
  assert.match(format('2027-12-31', '2028-01-01'), /^31 декабря 2027.* – 1 января 2028/)
  assert.equal(format('2027-03-20', '2027-03-21', {includeYear: true}), '20 – 21 марта 2027')
  assert.equal(format('', ''), 'Дата уточняется')
  for (const [locale, expected] of [['en-US', 'March 20 – 21'], ['en-GB', '20 – 21 March']]) {
    assert.equal(format('2027-03-20', '2027-03-21', {locale}).replace(/\s/g, ' '), expected)
    assert.equal(format('', '', {locale}), 'Date to be confirmed')
  }
})
