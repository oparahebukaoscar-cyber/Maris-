import React from 'react'
import { motion } from 'framer-motion'

const MajesticMarquee = ({ text = 'NEW SEASON ARRIVALS • ', speed = 10 }) => {
  const content = `${text}`.repeat(8)
  return (
    <div className="bg-white h-6 border-t border-b border-[rgba(60,42,33,0.1)] overflow-hidden">
      <div className="relative h-6 flex items-center">
        <motion.div
          className="whitespace-nowrap font-serif italic uppercase text-[12px] tracking-[0.5em] text-[#3C2A21] flex gap-10 px-6"
          animate={{ x: [0, -1200] }}
          transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
        >
          <span>{content}</span>
          <span>{content}</span>
        </motion.div>
      </div>
    </div>
  )
}

export default MajesticMarquee
