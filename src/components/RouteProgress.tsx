import { useEffect, useState } from 'react'
import { useRouterState } from '@tanstack/react-router'

// Only show the bar when a page switch is slow, so fast switches don't flash it.
const showAfter = 150

export function RouteProgress() {
  const pending = useRouterState({
    select: (s) => s.status === 'pending' || s.isLoading,
  })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!pending) {
      setVisible(false)
      return
    }
    const id = setTimeout(() => setVisible(true), showAfter)
    return () => clearTimeout(id)
  }, [pending])

  return (
    <div
      aria-hidden="true"
      data-visible={visible ? '' : undefined}
      className="route-progress"
    />
  )
}
