import React from 'react'
import { motion } from 'framer-motion';

const FadeScale = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.98 }}
    whileInView={{ opacity: 1, scale: 1.02 }}
    viewport={{ once: true }}
    transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export default FadeScale;
