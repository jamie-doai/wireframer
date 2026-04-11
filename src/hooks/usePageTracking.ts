import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useAnalytics } from './useAnalytics'
import { useAnalyticsContext } from '../context/AnalyticsContext'

export function usePageTracking() {
  const location = useLocation()
  const { track } = useAnalytics()
  const { enabled } = useAnalyticsContext()

  useEffect(() => {
    if (enabled) {
      track('$pageview', {
        path: location.pathname,
      })
    }
  }, [location.pathname, track, enabled])
}
