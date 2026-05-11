import React from 'react'
import { motion } from 'framer-motion'

const MarisButton = ({ children, variant = 'primary' }) => {
  const base = 'px-8 py-3 uppercase tracking-[0.2em] text-xs font-light transition-maris border rounded-sm'
  const primary = `${base} border border-[#3C2A21] bg-transparent text-[#3C2A21] hover:bg-[#3C2A21] hover:text-[#F2E8DF]`
  const secondary = `${base} border border-[#3C2A21] bg-transparent text-[#3C2A21] hover:bg-[#3C2A21] hover:text-[#F2E8DF]`

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`px-8 py-3 uppercase tracking-[0.2em] text-xs font-light transition-maris border rounded-sm ${variant === 'primary' ? primary : secondary}`}
    >
      {children}
    </motion.button>
  )
}

export default MarisButton
