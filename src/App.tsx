import { useWinterEdition } from './seasonal/useWinterEdition'
import { WinterHeader, WinterInteriorGarland, WinterSnowflakes } from './seasonal/WinterEdition'
import { selectPrimarySeason } from './config/season'
import { useEffect, useState } from 'react'
import { getMoscowDateISO, getRaceDateText, isRaceFinished } from './utils/raceDate'
import LatestNews from './components/LatestNews'
import SecondaryRoute from './pages/SecondaryRoute'
import { genericFeedbackContext } from '../shared/feedback'
import type { FeedbackContext } from '../shared/feedback'
import { allRaceEditionViews, isRaceInCalendar, calendarRaceEditions as races } from './data/raceEditions'
import type { Race } from './types/Race'
import type { Page } from './types/Page'
import CalendarPage, { type CalendarViewState } from './pages/CalendarPage'
import { NavigationRoot } from './navigation/Navigation'
import { usePageState } from './navigation/usePageState'
import { fallback } from './navigation/history'
import type { Route } from './navigation/history'
import './App.css'
import './refinements.css'
import './series-colors.css'
import './home-refinements.css'
import './history-refinements.css'
import './calendar-mobile-refinements.css'
import './theme-refinements.css'
import './athletes-refinements.css'
import './bottom-nav-glass.css'
import RaceCard from './components/RaceCard'
import BottomNav from './components/BottomNav'
import HomeShowcase from './components/HomeShowcase'
import { AthleteIcon, CalendarIcon, GearIcon, PointsTableIcon, ChevronRightIcon, LightningIcon } from './components/AppIcons'
import { groupRacesForHome, homeRaceDisplayDates } from './utils/homeRacePresentation'
import SportsRoute from './sports/SportsRoute'
import { sportsArea } from './sports/loader'

const regionalChampionship = '(?:North American|European|Asia-Pacific|African|Latin American|Oceania)'

function getShowcaseRaceName(name: string) {
  const cleanName = name.replace(/\s+/g, ' ').trim()

  if (/IRONMAN 70\.3 World Championship/i.test(cleanName)) return 'IRONMAN 70.3 World Championship'
  if (/IRONMAN World Championship/i.test(cleanName)) return 'IRONMAN World Championship'

  const t100Index = cleanName.search(/\bT100\b/i)
  if (t100Index >= 0) {
    const beforeT100 = cleanName.slice(0, t100Index).replace(/^(?:EKOÏ|Sokin)\s+/i, '').trim()
    const afterT100 = cleanName.slice(t100Index + 4).replace(/\s+(?:Triathlon )?World Tour.*$/i, '').trim()
    return ['T100', beforeT100, afterT100].filter(Boolean).join(' ')
  }

  const ironman703Index = cleanName.search(/\bIRONMAN 70\.3\b/i)
  if (ironman703Index >= 0) {
    const ironmanName = cleanName.slice(ironman703Index)
    const leadingChampionship = ironmanName.match(new RegExp(`^IRONMAN 70\\.3 ${regionalChampionship} Championship (.+)$`, 'i'))
    if (leadingChampionship) return `IRONMAN 70.3 ${leadingChampionship[1]}`
    return ironmanName.replace(new RegExp(`\\s+${regionalChampionship} Championship.*$`, 'i'), '').trim()
  }

  const ironmanIndex = cleanName.search(/\bIRONMAN\b/i)
  if (ironmanIndex >= 0) {
    const ironmanName = cleanName.slice(ironmanIndex)
    const leadingChampionship = ironmanName.match(new RegExp(`^IRONMAN ${regionalChampionship} Championship (.+)$`, 'i'))
    if (leadingChampionship) return `IRONMAN ${leadingChampionship[1]}`
    return ironmanName.replace(new RegExp(`\\s+${regionalChampionship} Championship.*$`, 'i'), '').trim()
  }

  return cleanName
}

function resolveRoute(route: Route): Route {
  if (sportsArea.peek() && route.page === 'race' && !allRaceEditionViews.some(r => r.editionId === route.id)) return fallback(route)
  if (route.page === 'athlete' && sportsArea.peek() && !sportsArea.peek()!.hasAthlete(route.id)) return fallback(route)
  return route
}

function App({ initialHash }: { initialHash?: string }) {
  const winter = useWinterEdition()
  return <NavigationRoot resolve={resolveRoute} initialHash={initialHash}>{(route, navigate, back) => <><AppScreen route={route} navigate={navigate} back={back} winter={winter} />{winter && <WinterSnowflakes />}{winter && ['calendar', 'athletes', 'more'].includes(route.page) && <WinterInteriorGarland />}</>}</NavigationRoot>
}

function AppScreen({ route, navigate, back, winter }: { winter: boolean; route: Route; navigate: (route: Route) => void; back: () => void }) {
  const [today, setToday] = useState(getMoscowDateISO)
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const refresh = () => {
      clearTimeout(timer)
      const day = getMoscowDateISO()
      setToday(day)
      const nextMidnight = Date.parse(`${day}T00:00:00+03:00`) + 86400000
      timer = setTimeout(refresh, Math.max(1, nextMidnight - Date.now()))
    }
    refresh()
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => { clearTimeout(timer); window.removeEventListener('focus', refresh); document.removeEventListener('visibilitychange', refresh) }
  }, [])
  const openFeedback = (feedback: FeedbackContext) => navigate({ page: 'feedback', feedback })
  const page = route.page
  const navigateSection = (page: Page) => navigate({ page })
  const openRace = (race: Race) => navigate({ page: 'race', id: race.editionId })
  const [calendarViewState, setCalendarViewState] = usePageState<CalendarViewState>('calendar', {
    search: '', filter: 'Все', timeFilter: 'upcoming', openArchiveYears: [],
  })

  const futureHomeRaces = groupRacesForHome(selectPrimarySeason(races).filter(isRaceInCalendar))
    .filter((race) => !isRaceFinished(race, today))
    .sort((a, b) => (a.dateISO || a.dateEndISO || '￿').localeCompare(b.dateISO || b.dateEndISO || '￿'))
  const showcaseRaces = futureHomeRaces.slice(0, 5)
  const upcomingRaces = futureHomeRaces.slice(0, 3)

  if (page === 'calendar') {
    return <CalendarPage races={races} searchRaces={allRaceEditionViews} onBack={back} onRaceClick={openRace} onNavigate={navigateSection} viewState={calendarViewState} onViewStateChange={setCalendarViewState} />
  }

  if (page === 'athletes' || page === 'athlete' || page === 'race' || page === 'rankings') return <SportsRoute route={route} navigate={navigate} back={back} />

  if (page === 'feedback' || page === 'more') return <SecondaryRoute page={page} context={route.page === 'feedback' ? route.feedback ?? genericFeedbackContext : genericFeedbackContext} onBack={back} onNavigate={navigateSection} onFeedback={() => openFeedback(genericFeedbackContext)} />

  return (
    <main className="app app--home-experiment">
      <header className="home-header">
        {winter && <WinterHeader />}
        <div className="home-header__top-row">
          <h1 className="home-wordmark" aria-label="300W⚡">
            <span className="home-wordmark__mark" aria-hidden="true"><LightningIcon /></span>
            <span className="home-wordmark__text" aria-hidden="true">300W</span>
          </h1>
          <button className="home-header__settings" type="button" aria-label="Настройки" onClick={() => navigateSection('more')}>
            <GearIcon />
          </button>
        </div>
      </header>

      <div className="home-content">
        <HomeShowcase today={today} races={showcaseRaces} onRaceClick={openRace} getRaceName={getShowcaseRaceName} />

        <section className="section home-races-section">
          <div className="section__header home-races-section__header">
            <h2>Ближайшие гонки</h2>
            <button onClick={() => navigateSection('calendar')}>Все <ChevronRightIcon className="home-races-section__chevron" /></button>
          </div>
          {upcomingRaces.map((race) => (
            <RaceCard edition={race} key={race.editionId} distance={race.distance} series={race.series} name={race.name} date={getRaceDateText(homeRaceDisplayDates(race))} city={race.city} country={race.country} gender={race.gender} onClick={() => openRace(race)} />
          ))}
        </section>

        <section className="features features--compact" aria-label="Разделы приложения">
          <button type="button" className="feature-card feature-card--compact" onClick={() => navigateSection('calendar')}><span className="feature-card__icon"><CalendarIcon /></span><span className="feature-card__copy"><span className="feature-card__title feature-card__title--calendar">Календарь<br />и результаты</span></span></button>
          <button type="button" className="feature-card feature-card--compact" onClick={() => navigateSection('athletes')}><span className="feature-card__icon"><AthleteIcon /></span><span className="feature-card__copy"><span className="feature-card__title">Профили атлетов</span></span></button>
          <button type="button" className="feature-card feature-card--compact" onClick={() => navigateSection('rankings')}><span className="feature-card__icon"><PointsTableIcon /></span><span className="feature-card__copy"><span className="feature-card__title">Рейтинги и очки</span></span></button>
        </section>

        <LatestNews />
      </div>

      <BottomNav currentPage="home" onNavigate={navigateSection} />
    </main>
  )
}

export default App
