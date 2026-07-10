import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches
    setEnabled(isFine)
    if (!isFine) return

    const move = (e) => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`
      }
    }
    const grow = () => dotRef.current?.classList.add('!w-10', '!h-10', '!bg-accent-400/20')
    const shrink = () => dotRef.current?.classList.remove('!w-10', '!h-10', '!bg-accent-400/20')

    window.addEventListener('mousemove', move)
    document.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('mouseenter', grow)
      el.addEventListener('mouseleave', shrink)
    })

    return () => window.removeEventListener('mousemove', move)
  }, [])

  if (!enabled) return null
  return <div ref={dotRef} className="cursor-dot hidden md:block" aria-hidden="true" />
}
