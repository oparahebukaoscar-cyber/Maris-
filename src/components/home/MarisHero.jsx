import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const slides = [
  'https://res.cloudinary.com/daekf2xyt/image/upload/v1778504068/download_-_2026-05-11T135001.274_v0cyyo.jpg',
  'https://res.cloudinary.com/daekf2xyt/image/upload/v1778504069/Chic_Chocolate_Brown_Strapless_Top_Trousers_ef98kg.jpg',
  'https://res.cloudinary.com/daekf2xyt/image/upload/v1778504064/3pcs_Retro_Chic_Commuter_Brown_Houndstooth_Wool_Suit_Set__Fitted_Blazer_Low-Waist_Skirt_Scarf_Includes_Shoulder_Pads_Tweed_Two_Piece_Set_Blazer_Set_For_Women_2_Piece_Sets_Woman_Classy_Burgundy_Outfit_Women_Blaze_fim7ly.jpg'
]

const MarisHero = ({ contentShift = 'pt-64', title = 'The Atelier Selection', subtitle = "An exclusive curation of this season's most defining silhouettes and textures.", onNavigate = () => {} }) => {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % slides.length), 5000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative w-full h-[90vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1.06 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        >
          <img
            src={slides[index]}
            alt={`Slide ${index + 1}`}
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center 20%' }}
          />

          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(245, 245, 220, 0.4) 50%, rgba(245, 245, 220, 0.8) 100%)'
            }}
          />
        </motion.div>
      </AnimatePresence>

      <div className={`relative z-10 max-w-4xl mx-auto text-center px-6 ${contentShift}`}>
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="font-serif italic text-7xl leading-tight text-[#3C2A21]"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-base tracking-widest font-light text-[#3C2A21]"
        >
          {subtitle}
        </motion.p>

        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => onNavigate('shop')}
            className="px-6 py-3 bg-[#3C2A21] text-white uppercase tracking-widest text-sm rounded-sm transform transition duration-200 hover:-translate-y-0.5"
          >
            Explore Collection
          </button>

          <button
            onClick={() => { onNavigate('home'); setTimeout(() => { window.location.hash = '#lookbook' }, 80) }}
            className="px-6 py-3 border border-[#3C2A21] text-[#3C2A21] uppercase tracking-widest text-sm rounded-sm bg-transparent transform transition duration-200 hover:bg-[#3C2A21] hover:text-white hover:-translate-y-0.5"
          >
            View Archive
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-8 text-[10px] tracking-widest text-[#3C2A21]/60">
        EST. 2024 / HAUTE COUTURE
      </div>
    </section>
  )
}

export default MarisHero
