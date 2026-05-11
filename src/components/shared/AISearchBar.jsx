import React from 'react'
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';

const AISearchBar = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center px-6"
        >
          <button onClick={onClose} className="absolute top-10 right-10 text-white/50 hover:text-white">
            <X size={32} strokeWidth={1} />
          </button>

          <div className="w-full max-w-3xl">
            <div className="relative">
              <input 
                autoFocus
                placeholder="Describe the aesthetic you're looking for..."
                className="w-full bg-transparent border-b border-white/20 py-6 text-2xl font-light outline-none placeholder:text-white/20 focus:border-white/60 transition-colors"
              />
              <Sparkles className="absolute right-0 top-1/2 -translate-y-1/2 text-white/40" />
              {/* Animated AI Glow line */}
              <motion.div 
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-0 h-[1px] w-1/2 bg-gradient-to-r from-transparent via-white to-transparent"
              />
            </div>
            <p className="mt-4 text-[10px] tracking-[0.2em] text-white/30 uppercase italic">
              AI Stylist: Try "Gold accents for a summer gala in Milan"
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AISearchBar;

