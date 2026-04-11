import { useEffect } from 'react'
import posthog from 'posthog-js'
import { useAnalyticsContext } from '../context/AnalyticsContext'

let isInitialized = false

export function useAnalytics() {
  const { enabled } = useAnalyticsContext()

  useEffect(() => {
    const projectKey = import.meta.env.VITE_POSTHOG_KEY

    if (enabled && projectKey && !isInitialized) {
      posthog.init(projectKey, {
        api_host: 'https://us.posthog.com',
        autocapture: false,
      })
      isInitialized = true
    }
  }, [enabled])

  return {
    track: (event: string, properties?: Record<string, unknown>) => {
      if (enabled) {
        posthog.capture(event, properties)
      }
    },
    identify: (userId: string, properties?: Record<string, unknown>) => {
      if (enabled) {
        posthog.identify(userId, properties)
      }
    },
  }
}
