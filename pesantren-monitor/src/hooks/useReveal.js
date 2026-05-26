import { useEffect } from 'react'

export function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        const el = entry.target
        const delay = parseFloat(el.style.getPropertyValue('--delay') || '0')
        setTimeout(() => el.classList.add('visible'), delay * 1000)
        obs.unobserve(el)
      })
    }, { threshold: 0.12 })

    // Small delay so DOM is painted
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
        if (!el.classList.contains('visible')) obs.observe(el)
      })
    }, 50)

    return () => { clearTimeout(timer); obs.disconnect() }
  })
}
