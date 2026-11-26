import { useCallback, useEffect, useRef, useState } from 'react'

export function useToast() {
  const [toast, setToast] = useState('')
  const timeoutRef = useRef(null)

  const notify = useCallback((message) => {
    window.clearTimeout(timeoutRef.current)
    setToast(message)
    timeoutRef.current = window.setTimeout(() => setToast(''), 2800)
  }, [])

  useEffect(() => () => window.clearTimeout(timeoutRef.current), [])

  return { toast, notify }
}
