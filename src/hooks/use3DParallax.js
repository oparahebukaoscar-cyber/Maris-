import { useSpring } from 'framer-motion'

export const use3DParallax = () => {
  const x = useSpring(0, { stiffness: 100, damping: 30 })
  const y = useSpring(0, { stiffness: 100, damping: 30 })

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window
    const rotateX = (e.clientY / innerHeight - 0.5) * 20
    const rotateY = (e.clientX / innerWidth - 0.5) * -20
    x.set(rotateY)
    y.set(rotateX)
  }

  return { x, y, handleMouseMove }
}

export default use3DParallax
