import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const pairs = [
  [
    'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/download_-_2026-05-10T051742.554_nkywkr.jpg',
    'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/The_Ultimate_Guide_to_Wedding_Dressing_rnewb8.jpg'
  ],
  [
    'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451214/download_-_2026-05-10T051029.209_yvopcc.jpg',
    'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/download_-_2026-05-10T051742.554_nkywkr.jpg'
  ],
  [
    'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/download_-_2026-05-10T051644.151_cdcaib.jpg',
    'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451213/Official_Website_waah88.jpg'
  ],
  [
    'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451213/Frascara_Fall_Winter_2024_eewaz7.jpg',
    'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/download_-_2026-05-10T051742.554_nkywkr.jpg'
  ]
]

export default function EleganceInWhite() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl text-[#3C2A21]">The Purity of Grace</h2>
          <p className="text-sm text-[#3C2A21]/90 mt-2">A curation of timeless elegance in white.</p>
        </div>

        <div className="space-y-6">
          {pairs.map((pair, i) => (
            <div key={i} className="relative flex flex-col md:flex-row items-stretch border border-[#3C2A21]/10 overflow-hidden">
              <div className="w-full md:w-1/2 h-56 md:h-72">
                <img src={pair[0]} alt={`left-${i}`} className="w-full h-full object-cover" />
              </div>

              <div className="hidden md:flex items-center justify-center w-0 md:w-16 relative">
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
                  <div className="w-px h-16 bg-[#3C2A21]" style={{ opacity: 0.2 }} />
                  <div className="flex items-center gap-1">
                    <ChevronLeft size={14} className="text-[#3C2A21]/80" />
                    <ChevronRight size={14} className="text-[#3C2A21]/80" />
                  </div>
                </div>
              </div>

              <div className="w-full md:w-1/2 h-56 md:h-72">
                <img src={pair[1]} alt={`right-${i}`} className="w-full h-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
