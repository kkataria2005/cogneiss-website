import { useEffect, useRef, useState } from 'react'

export function useMainNavMobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    function handleOutsideClick(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('click', handleOutsideClick)
    return () => document.removeEventListener('click', handleOutsideClick)
  }, [isOpen])

  function toggle() {
    setIsOpen((prev) => !prev)
  }

  return { isOpen, toggle, containerRef }
}
