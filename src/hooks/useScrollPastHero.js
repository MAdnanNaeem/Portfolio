import { useEffect, useState } from 'react'

// True once the hero photo anchor has scrolled out from under the fixed navbar —
// used to hand the profile photo off from its large hero placement to the small
// navbar avatar. Uses IntersectionObserver against the actual anchor element (rather
// than a manually-computed scroll offset) so it stays accurate regardless of how
// tall the hero content is or which breakpoint is active.
const NAVBAR_HEIGHT = 64 // px, matches Navbar's h-16

export function useScrollPastHero() {
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    const anchor = document.getElementById('hero-photo-anchor')
    if (!anchor) return

    const observer = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { rootMargin: `-${NAVBAR_HEIGHT}px 0px 0px 0px`, threshold: 0 }
    )
    observer.observe(anchor)
    return () => observer.disconnect()
  }, [])

  return pastHero
}
