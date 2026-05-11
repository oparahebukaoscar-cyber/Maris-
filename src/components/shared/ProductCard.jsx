import React from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Search } from 'lucide-react'

const formatPrice = (p) => {
  if (!p) return ''
  if (typeof p === 'number') return new Intl.NumberFormat('en-NG').format(p)
  return p
}

export default function ProductCard({ item }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-[#F2E8DF] rounded-[2px] transition-all duration-500">
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-[#3C2A21]/0 group-hover:bg-[#3C2A21]/5 transition-colors duration-500" />

        {/* Hover glass overlay: Quick Add / View */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-auto">
            <div className="bg-white/30 backdrop-blur-sm border border-white/30 px-3 py-2 rounded-full flex items-center gap-3 text-[11px] text-[#3C2A21]">
              <button className="flex items-center gap-2">
                <ShoppingBag size={12} />
                <span className="uppercase tracking-[0.3em] text-[10px]">Quick Add</span>
              </button>
              <button className="flex items-center gap-2">
                <Search size={12} />
                <span className="uppercase tracking-[0.3em] text-[10px]">View</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 text-center">
        {item.tag && (
          <div className="text-[#3C2A21] text-[10px] uppercase tracking-[0.5em] mb-1">{item.tag}</div>
        )}

        <h4 className="text-[#3C2A21] font-serif text-[13px] tracking-tight truncate px-2">{item.name}</h4>

        <div className="flex justify-center items-center gap-2 my-1">
          {item.oldPrice && (
            <span className="text-gray-400 text-[11px] line-through font-normal">₦{formatPrice(item.oldPrice)}</span>
          )}
          <span className="text-[#3C2A21] text-[12px] font-bold">₦{formatPrice(item.price)}</span>
        </div>
      </div>
    </motion.div>
  )
}
