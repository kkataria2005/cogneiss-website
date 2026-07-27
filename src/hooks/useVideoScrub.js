import { useEffect, useRef } from 'react'

export function useVideoScrub(videoRef) {
  const prevXRef = useRef(null)
  const scrubTargetTimeRef = useRef(0)
  const isSeekingRef = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const desktopQuery = window.matchMedia('(min-width: 1024px)')

    function handleLoadedMetadata() {
      scrubTargetTimeRef.current = video.currentTime
    }

    function handleSeeked() {
      isSeekingRef.current = false
      if (Math.abs(scrubTargetTimeRef.current - video.currentTime) > 0.03) {
        isSeekingRef.current = true
        video.currentTime = scrubTargetTimeRef.current
      }
    }

    function handleMouseMove(e) {
      if (!desktopQuery.matches) return

      const currentX = e.clientX
      if (prevXRef.current === null) {
        prevXRef.current = currentX
        return
      }
      const deltaX = currentX - prevXRef.current
      prevXRef.current = currentX

      const duration = video.duration || 1
      scrubTargetTimeRef.current = Math.max(
        0,
        Math.min(duration, scrubTargetTimeRef.current + (deltaX / window.innerWidth) * 0.8 * duration)
      )

      if (!isSeekingRef.current) {
        isSeekingRef.current = true
        video.currentTime = scrubTargetTimeRef.current
      }
    }

    function syncPlaybackMode() {
      if (desktopQuery.matches) {
        video.autoplay = false
        video.pause()
      } else {
        video.autoplay = true
        video.play().catch(() => {})
      }
    }

    video.addEventListener('loadedmetadata', handleLoadedMetadata)
    video.addEventListener('seeked', handleSeeked)
    window.addEventListener('mousemove', handleMouseMove)
    desktopQuery.addEventListener('change', syncPlaybackMode)
    syncPlaybackMode()

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
      video.removeEventListener('seeked', handleSeeked)
      window.removeEventListener('mousemove', handleMouseMove)
      desktopQuery.removeEventListener('change', syncPlaybackMode)
    }
  }, [videoRef])
}
