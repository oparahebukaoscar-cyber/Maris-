import React, { useState } from 'react'
import { Search, ShoppingBag } from 'lucide-react'

const links = ['MARIS', 'SHOP', 'ABOUT', 'JEWELRY']

const Navbar = ({ onNavigate = () => {} }) => {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-white border-b border-[#3C2A21]/5 h-20">
      <div className="max-w-7xl mx-auto h-full px-6 md:px-10 flex items-center justify-between">

        {/* Mobile: hamburger */}
        <div className="flex items-center md:hidden">
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen(v => !v)}
            className="p-2"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3C2A21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Centered links (desktop) */}
        <ul className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 gap-10">
          {links.map((l) => (
            <li key={l}>
              {l === 'ABOUT' ? (
                <span aria-disabled="true" tabIndex={-1} className="font-serif text-[11px] tracking-[0.4em] uppercase text-[#3C2A21] opacity-60 cursor-default select-none">{l}</span>
              ) : (
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    if (l === 'MARIS') return onNavigate('home')
                    if (l === 'SHOP') return onNavigate('shop')
                    if (l === 'JEWELRY') {
                      onNavigate('shop')
                      setTimeout(() => { window.location.hash = '#jewelry' }, 200)
                    }
                  }}
                  className="font-serif text-[11px] tracking-[0.4em] uppercase text-[#3C2A21] hover:opacity-60 transition-opacity"
                >
                  {l}
                </a>
              )}
            </li>
          ))}
        </ul>

        {/* Right icons */}
        <div className="flex items-center gap-4">
          <button className="p-2">
            <Search size={18} strokeWidth={1.5} className="text-[#3C2A21]" />
          </button>

          <button className="p-2">
            <ShoppingBag size={18} strokeWidth={1.5} className="text-[#3C2A21]" />
          </button>
        </div>

      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-[#3C2A21]/5">
          <ul className="flex flex-col items-center py-6 gap-6">
            {links.map((l) => (
              <li key={l}>
                {l === 'ABOUT' ? (
                  <span aria-disabled="true" tabIndex={-1} className="font-serif text-[14px] tracking-[0.4em] uppercase text-[#3C2A21] opacity-60 cursor-default select-none">{l}</span>
                ) : (
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault(); setOpen(false)
                      if (l === 'MARIS') return onNavigate('home')
                      if (l === 'SHOP') return onNavigate('shop')
                      if (l === 'JEWELRY') {
                        onNavigate('shop')
                        setTimeout(() => { window.location.hash = '#jewelry' }, 200)
                      }
                    }}
                    className="font-serif text-[14px] tracking-[0.4em] uppercase text-[#3C2A21] hover:opacity-60 transition-opacity"
                  >
                    {l}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}

export default Navbar
