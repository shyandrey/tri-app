import { useEffect, useState } from 'react'
import type { ComponentProps } from 'react'
import type SecondaryPages from './secondary-pages'
import { createAsyncResource } from '../sports/resource'

// Loaded only when the owner opens More or Feedback; no idle/startup prefetch.
const secondaryPages = createAsyncResource(() => import('./secondary-pages'))

export default function SecondaryRoute(props: ComponentProps<typeof SecondaryPages>) {
  const [page, setPage] = useState(() => secondaryPages.peek())
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let active = true
    secondaryPages.load().then(value => { if (active) setPage(value) }, () => { if (active) setFailed(true) })
    return () => { active = false }
  }, [])
  if (page) return <page.default {...props} />
  return <main className="app" data-route-pending="true">
    <button className="page-back-button" type="button" onClick={props.onBack}>← Назад</button>
    <section className="section">
      <h1>{props.page === 'more' ? 'Ещё' : 'Сообщить об ошибке'}</h1>
      {failed ? <div role="alert">
        <p>Не удалось загрузить раздел. Проверьте соединение и повторите попытку.</p>
        <button type="button" onClick={() => window.location.reload()}>Повторить</button>
      </div> : <p role="status">Загрузка...</p>}
    </section>
  </main>
}
