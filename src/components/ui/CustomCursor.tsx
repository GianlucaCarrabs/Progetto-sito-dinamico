import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)
  const rafRef = useRef<number>(0)
  const targetRef = useRef({ x: -100, y: -100 })
  const currentRef = useRef({ x: -100, y: -100 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
    }
    const onDown = () => setClicked(true)
    const onUp = () => setClicked(false)
    const onHoverIn = () => setHovered(true)
    const onHoverOut = () => setHovered(false)

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const animate = () => {
      currentRef.current.x = lerp(currentRef.current.x, targetRef.current.x, 0.15)
      currentRef.current.y = lerp(currentRef.current.y, targetRef.current.y, 0.15)
      setPos({ x: currentRef.current.x, y: currentRef.current.y })
      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)

    const interactiveEls = document.querySelectorAll('a,button,[data-cursor]')
    interactiveEls.forEach(el => {
      el.addEventListener('mouseenter', onHoverIn)
      el.addEventListener('mouseleave', onHoverOut)
    })

    return () => {
      cancelAnimationFrame(rafRef.current)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
    }
  }, [])

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border border-[#c8a96e]"
        style={{ width: 40, height: 40, marginLeft: -20, marginTop: -20 }}
        animate={{
          x: pos.x,
          y: pos.y,
          scale: hovered ? 1.6 : clicked ? 0.8 : 1,
          opacity: hovered ? 0.6 : 1,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 30, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-[#c8a96e]"
        style={{ width: 6, height: 6, marginLeft: -3, marginTop: -3 }}
        animate={{ x: targetRef.current.x, y: targetRef.current.y, scale: clicked ? 0.5 : 1 }}
        transition={{ type: 'tween', duration: 0 }}
      />
    </>
  )
}
