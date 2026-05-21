import { useEffect } from 'react'

export function Toast({ message, onClear }) {
  useEffect(() => {
    if (!message) return undefined
    const timer = window.setTimeout(onClear, 2200)
    return () => window.clearTimeout(timer)
  }, [message, onClear])

  if (!message) {
    return null
  }

  return (
    <div className="toast" role="status">
      {message}
    </div>
  )
}
