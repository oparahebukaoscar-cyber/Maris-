import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const Lookbook = ({ images = [] }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const bgImage = images[0] || 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/download_-_2026-05-10T051742.554_nkywkr.jpg'

  return (
    <section ref={ref} className="relative h-[120vh] overflow-hidden flex items-center justify-center">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage})`, opacity: 0.5, filter: 'grayscale(40%)' }}
        />
      </motion.div>

      <div className="z-10 text-center max-w-2xl px-6">
        <span className="text-[10px] tracking-[0.4em] uppercase opacity-60 mb-4 block text-[#3C2A21]">The 2026 Collection</span>
        <h2 className="playfair text-6xl mb-8 italic text-[#3C2A21]">Silence & Stone</h2>
        <p className="font-light leading-relaxed text-[#3C2A21]/80">A study in minimalism and raw earth elements. Each piece is hand-carved in our Paris atelier.</p>
      </div>
    </section>
  );
};

export default Lookbook;
