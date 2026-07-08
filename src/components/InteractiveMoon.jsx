import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloatingElements } from './BackgroundLayers';

export const InteractiveMoon = () => {
  const [isActive, setIsActive] = useState(false);

  const handleClick = () => {
    if (isActive) return;
    setIsActive(true);
    setTimeout(() => setIsActive(false), 5000); // 5 seconds of intense glow
  };

  return (
    <>
      <motion.div
        onClick={handleClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed top-10 right-10 md:top-20 md:right-32 w-24 h-24 md:w-32 md:h-32 rounded-full cursor-pointer z-0 pointer-events-auto"
      >
        <motion.div 
          animate={{ 
            boxShadow: isActive 
              ? '0 0 150px 60px rgba(255,255,255,0.8), inset 0 0 40px 10px rgba(255,255,255,0.8)' 
              : '0 0 80px 30px rgba(255,255,255,0.3), inset 0 0 20px 5px rgba(255,255,255,0.5)'
          }}
          transition={{ duration: 1 }}
          className="absolute inset-0 rounded-full bg-gradient-to-br from-white via-white/90 to-transparent mix-blend-screen"
        />
        {/* Craters */}
        <div className="absolute top-4 left-6 w-4 h-4 rounded-full bg-black/10 blur-[1px]" />
        <div className="absolute bottom-6 right-8 w-6 h-6 rounded-full bg-black/10 blur-[2px]" />
        <div className="absolute top-10 right-4 w-3 h-3 rounded-full bg-black/10 blur-[1px]" />
      </motion.div>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 pointer-events-none z-10"
          >
            <FloatingElements count={40} type="star" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
