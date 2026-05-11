import React from 'react'
import { motion } from 'framer-motion'
import MarisButton from '../components/shared/MarisButton'

const ProductPage = () => {
  const product = {
    name: 'Aurelia Ring',
    price: '$2,400',
    description:
      'Hand-sculpted, 18k yellow gold ring with a satin finish. Minimal lines meet architectural volume — made in small batches at our Paris atelier.',
    images: ['/assets/images/ring.jpg']
  }

  return (
    <motion.article initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-24 px-6 md:px-10 max-w-6xl mx-auto text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <div className="w-full aspect-square bg-zinc-900 overflow-hidden rounded-md">
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex gap-4">
            {product.images.map((img, i) => (
              <div key={i} className="w-20 h-20 bg-zinc-900 overflow-hidden rounded-md">
                <img src={img} alt={`${product.name} ${i}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4">
          <h1 className="playfair text-4xl mb-3">{product.name}</h1>
          <p className="text-[10px] tracking-[0.2em] uppercase text-white/60 mb-6">{product.price}</p>

          <p className="text-white/70 leading-relaxed mb-8">{product.description}</p>

          <div className="flex items-center gap-4">
            <MarisButton>Buy Now</MarisButton>
            <MarisButton variant="secondary">Add to Wishlist</MarisButton>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default ProductPage
