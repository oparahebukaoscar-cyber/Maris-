import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const images = [
  {
    id: 1,
    src: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451213/Frascara_Fall_Winter_2024_eewaz7.jpg',
    top: '6vh',
    left: '6vw',
    w: '30vw',
    h: '48vh',
    parallax: -200,
    z: 0,
    borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%'
  },
  {
    id: 2,
    src: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/black_outfit_ovynze.jpg',
    top: '12vh',
    left: '38vw',
    w: '26vw',
    h: '50vh',
    parallax: 400,
    z: 20,
    borderRadius: '50%'
  },
  {
    id: 3,
    src: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/download_-_2026-05-10T051644.151_cdcaib.jpg',
    top: '8vh',
    left: '66vw',
    w: '22vw',
    h: '40vh',
    parallax: -150,
    z: 0,
    borderRadius: '80% 20% 60% 20% / 30% 70% 20% 80%'
  },
  {
    id: 4,
    src: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451218/download_-_2026-05-10T050447.220_g3qstq.jpg',
    top: '48vh',
    left: '10vw',
    w: '36vw',
    h: '56vh',
    parallax: 300,
    z: 20,
    borderRadius: '40% 60% 10% 90% / 60% 20% 80% 40%'
  },
  {
    id: 5,
    src: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451213/Frascara_Fall_Winter_2024_eewaz7.jpg',
    top: '62vh',
    left: '44vw',
    w: '24vw',
    h: '36vh',
    parallax: -240,
    z: 0,
    borderRadius: '50% 50% 50% 50% / 40% 60% 30% 70%'
  },
  {
    id: 6,
    src: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/black_outfit_ovynze.jpg',
    top: '36vh',
    left: '74vw',
    w: '18vw',
    h: '30vh',
    parallax: 360,
    z: 20,
    borderRadius: '50% 50% 0 0 / 100% 100% 0 0'
  }
];

function Layer({ layer, scrollYProgress }) {
  const y = useTransform(scrollYProgress, [0, 1], [0, layer.parallax]);

  return (
    <motion.div
      className="absolute overflow-hidden will-change-transform"
      style={{
        top: layer.top,
        left: layer.left,
        width: layer.w,
        height: layer.h,
        y,
        zIndex: layer.z,
        borderRadius: layer.borderRadius
      }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 80, damping: 14 }}
    >
      <img src={layer.src} alt="" className="w-full h-full object-cover" draggable={false} />
    </motion.div>
  );
}

export default function KineticPictureOverlay() {
  const { scrollYProgress } = useScroll();

  return (
    <section className="relative w-full h-[110vh] bg-black overflow-hidden">
      {/* Layers */}
      {images.map((layer) => (
        <Layer key={layer.id} layer={layer} scrollYProgress={scrollYProgress} />
      ))}

      {/* Centered Title */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h2 className="font-serif text-6xl md:text-8xl lg:text-[96px] text-[#D4AF37] leading-none z-10 tracking-tight uppercase">
          THE MARIS LEGACY
        </h2>
      </div>
    </section>
  );
}
