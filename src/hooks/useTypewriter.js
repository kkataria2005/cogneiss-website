import { useEffect, useState } from 'react'

export function useTypewriter(text, speed = 38, startDelay = 600) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let charIndex = 0
    let intervalId = null

    const startTimeout = setTimeout(() => {
      intervalId = setInterval(() => {
        charIndex += 1
        setDisplayed(text.slice(0, charIndex))
        if (charIndex >= text.length) {
          clearInterval(intervalId)
          setDone(true)
        }
      }, speed)
    }, startDelay)

    return () => {
      clearTimeout(startTimeout)
      if (intervalId) clearInterval(intervalId)
    }
  }, [text, speed, startDelay])

  return { displayed, done }
}
