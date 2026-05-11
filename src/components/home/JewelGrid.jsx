import React from 'react'
import Card3D from '../shared/Card3D';
import FadeScale from '../animations/FadeScale';
import { motion } from 'framer-motion'

const products = [
  { id: 1, name: 'Esme — Burgundy Maxi', price: '$3,200', img: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/Esme___Burgundy_Square-Neck_Maxi_Dress_With_Cape_Sleeves_ltvghi.jpg' },
  { id: 2, name: 'Look — Studio One', price: '$5,100', img: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/download_-_2026-05-10T051742.554_nkywkr.jpg' },
  { id: 3, name: 'Look — Studio Two', price: '$4,400', img: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778451214/download_-_2026-05-10T051029.209_yvopcc.jpg' },
];

const JewelGrid = () => (
  <section className="py-20 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
      {products.map((item, i) => (
        <FadeScale key={item.id} delay={i * 0.08}>
          <Card3D className="group cursor-pointer">
            <div className="aspect-[3/4] overflow-hidden mb-6 rounded-md">
              <motion.img
                src={item.img}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                initial={{ scale: 1 }}
                whileInView={{ scale: 1.03 }}
                viewport={{ once: true }}
              />
            </div>
            <h3 className="playfair text-xl mb-1 text-[#3C2A21]">{item.name}</h3>
            <p className="text-[10px] tracking-widest text-[#3C2A21]/70 uppercase">{item.price}</p>
          </Card3D>
        </FadeScale>
      ))}
    </div>
  </section>
);

export default JewelGrid;
