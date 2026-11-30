import { useEffect, useMemo, useState } from 'react'

const msToNextMinute = () => 60_000 - (Date.now() % 60_000) + 50

/** Current time in `timeZone`, formatted like a menu-bar clock ("3:18 am"), updated each minute. */
export function useClock(timeZone: string): string {
  const [now, setNow] = useState(() => new Date())
  const format = useMemo(
    () => new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone }),
    [timeZone],
  )

  useEffect(() => {
    let timer = 0
    const tick = () => {
      setNow(new Date())
      timer = window.setTimeout(tick, msToNextMinute())
    }
    timer = window.setTimeout(tick, msToNextMinute())
    return () => window.clearTimeout(timer)
  }, [])

  return format.format(now).toLowerCase()
}
