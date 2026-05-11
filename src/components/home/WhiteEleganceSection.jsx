import React from 'react'

const pairs = [
  [
    'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/download_-_2026-05-10T051714.488_luo5gz.jpg',
    'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/The_Ultimate_Guide_to_Wedding_Dressing_rnewb8.jpg'
  ],
  [
    'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451210/White_dress_gj8vcs.jpg',
    'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/download_-_2026-05-10T051742.554_nkywkr.jpg'
  ],
  [
    'https://res.cloudinary.com/daekf2xyt/image/upload/v1778503492/Luxe_Feeling_Sequin_Gown_-_White___Fashion_Nova_h8qpfn.jpg',
    'https://res.cloudinary.com/daekf2xyt/image/upload/v1778503263/download_-_2026-05-11T133942.548_eccuey.jpg'
  ],
  [
    'https://res.cloudinary.com/daekf2xyt/image/upload/v1778503263/download_-_2026-05-11T133942.548_eccuey.jpg',
    'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/download_-_2026-05-10T051714.488_luo5gz.jpg'
  ]
]

export default function WhiteEleganceSection() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-32">
        <div className="text-center">
          <h2 className="font-serif text-3xl text-[#3C2A21]">The Purity of Grace</h2>
          <p className="mt-2 text-xs uppercase tracking-[0.45em] text-[#3C2A21]/80">A curation of timeless elegance in white.</p>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {pairs.map((pair, i) => (
            <div key={i} className="relative overflow-hidden h-56 md:h-72 bg-white">
              <div className="flex h-full w-full">
                <div className="w-1/2 h-full">
                  <img src={pair[0]} alt={`left-${i}`} className="w-full h-full object-cover" />
                </div>

                <div className="w-1/2 h-full">
                  <img src={pair[1]} alt={`right-${i}`} className="w-full h-full object-cover" />
                </div>
              </div>

              {/* divider */}
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#3C2A21]" style={{ opacity: 0.3 }} aria-hidden="true" />

              {/* small square with arrows centered on the divider */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="w-7 h-7 bg-white border border-[#3C2A21]/20 flex items-center justify-center text-[10px] text-[#3C2A21]">
                  ←|→
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
