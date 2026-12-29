import { useEffect, useState } from 'react'
import { WINTER_END, winterEditionActive } from './winterLifetime'

export function useWinterEdition() {
  const [active, setActive] = useState(() => winterEditionActive(Date.now()))
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const refresh = () => {
      clearTimeout(timer)
      const now = Date.now()
      setActive(winterEditionActive(now))
      if (now < WINTER_END) timer = setTimeout(refresh, Math.min(WINTER_END - now, 2147483647))
    }
    refresh()
    window.addEventListener('focus', refresh)
    window.addEventListener('pageshow', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('focus', refresh)
      window.removeEventListener('pageshow', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])
  return active
}

