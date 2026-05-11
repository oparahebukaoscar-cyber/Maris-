import React, { useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { Search } from 'lucide-react';

// Aggressive: absolute scattered layout using vw/vh and clip-path "liquid" shapes
const items = [
  {
    id: 1,
    title: 'Frascara Editorial',
    src: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451213/Frascara_Fall_Winter_2024_eewaz7.jpg',
    top: '6vh',
    left: '4vw',
    w: '40vw',
    h: '64vh',
    clip: 'polygon(20% 0, 86% 6%, 100% 28%, 82% 66%, 46% 100%, 8% 64%, 6% 28%)',
    float: 26,
    dur: 7.2
  },
  {
    id: 2,
    title: 'Obsidian Chic',
    src: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/black_outfit_ovynze.jpg',
    top: '10vh',
    left: '48vw',
    w: '34vw',
    h: '56vh',
    clip: 'polygon(12% 10%, 100% 0, 88% 58%, 62% 86%, 26% 76%, 10% 46%)',
    float: 18,
    dur: 6.4
  },
  {
    id: 3,
    title: 'Ivory Satin Slip',
    src: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/download_-_2026-05-10T051644.151_cdcaib.jpg',
    top: '22vh',
    left: '74vw',
    w: '22vw',
    h: '46vh',
    clip: 'polygon(5% 10%, 96% 6%, 88% 70%, 52% 94%, 10% 86%)',
    float: 22,
    dur: 8.1
  },
  {
    id: 4,
    title: 'CEO Power Suit',
    src: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451218/download_-_2026-05-10T050447.220_g3qstq.jpg',
    top: '40vh',
    left: '10vw',
    w: '30vw',
    h: '48vh',
    clip: 'polygon(10% 0, 86% 8%, 96% 48%, 62% 88%, 22% 78%, 6% 40%)',
    float: 16,
    dur: 6.6
  },
  {
    id: 5,
    title: 'Royal Burgundy Suite',
    src: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/Asymmetric_Burgundy_Necklace_Earrings_Ring_Bracelet_Luxury_Jewelry_Set_uioekd.jpg',
    top: '28vh',
    left: '42vw',
    w: '26vw',
    h: '36vh',
    clip: 'polygon(12% 8%, 90% 0, 100% 36%, 72% 86%, 30% 88%, 6% 44%)',
    float: 20,
    dur: 9.0
  },
  {
    id: 6,
    title: 'Pearl Adornment',
    src: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451209/3pcs_Luxurious_Elegant_And_Charming_Pearl_Flower_Pendant_Necklace_And_Earrings_Set_For_Women_Perfect_For_Parties_And_Gifting_zxxtw4.jpg',
    top: '52vh',
    left: '68vw',
    w: '24vw',
    h: '34vh',
    clip: 'polygon(10% 8%, 86% 6%, 92% 52%, 64% 84%, 26% 80%, 6% 44%)',
    float: 19,
    dur: 7.6
  }
];

export default function OrganicCollectionGrid() {
  const [hovering, setHovering] = useState(false);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  function onMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cursorX.set(x);
    cursorY.set(y);
  }

  return (
    <section
      className="relative w-full h-[78vh] md:h-[72vh] overflow-visible"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onMouseMove={onMove}
    >
      {/* Scattered absolute images with liquid clip-paths */}
      {items.map((it) => (
        <motion.div
          key={it.id}
          className="absolute shadow-2xl overflow-hidden will-change-transform"
          style={{
            top: it.top,
            left: it.left,
            width: it.w,
            height: it.h,
            clipPath: it.clip,
            WebkitClipPath: it.clip
          }}
          initial={{ y: 0, rotate: 0 }}
          animate={{ y: [0, -it.float, 0] }}
          transition={{ duration: it.dur, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
          whileHover={{ scale: 1.1, rotate: 2 }}
        >
          <img src={it.src} alt={it.title} className="w-full h-full object-cover block" draggable={false} />

          {/* Hover glass + label */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h3 className="text-lg font-serif text-[#D4AF37]">{it.title}</h3>
            </div>
          </div>
        </motion.div>
      ))}

      {/* Cursor-following difference text */}
      <motion.div
        className="pointer-events-none absolute select-none font-serif text-[48px] md:text-[72px] text-white uppercase"
        style={{ left: cursorX, top: cursorY, mixBlendMode: 'difference', transform: 'translate(-50%, -50%)' }}
        animate={{ opacity: hovering ? 1 : 0 }}
        transition={{ duration: 0.18 }}
      >
        MARIS
      </motion.div>
    </section>
  );
}
