import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const BirthdayCake = ({ onBlowCandles }) => {
  const [candlesBlown, setCandlesBlown] = useState(false);

  const handleCakeClick = () => {
    if (candlesBlown) return;
    setCandlesBlown(true);
    
    // Slight pause to dim candles, then trigger the celebration after 1 second
    setTimeout(() => {
      onBlowCandles();
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.5 }}
      className="flex flex-col items-center justify-center my-12"
    >
      <h3 className="text-2xl md:text-4xl font-cursive text-brand-pink text-glow mb-8 animate-pulse">
        Make a Wish, Pavani 🎂
      </h3>

      <motion.div
        onClick={handleCakeClick}
        whileHover={!candlesBlown ? { scale: 1.05 } : {}}
        className={`relative w-48 h-48 md:w-64 md:h-64 ${!candlesBlown ? 'cursor-pointer' : ''}`}
      >
        {/* Glow behind cake */}
        <div className={`absolute -inset-10 bg-brand-pink/20 rounded-full blur-3xl transition-opacity duration-1000 ${candlesBlown ? 'opacity-0' : 'opacity-100 animate-pulse-glow'}`} />
        
        {/* Cake Base (using generic emoji for simplicity and performance, but styled luxuriously) */}
        <div className="absolute inset-0 flex items-center justify-center text-[100px] md:text-[140px] drop-shadow-[0_20px_30px_rgba(255,77,136,0.3)]">
          🎂
        </div>

        {/* Custom Candles overlay to blow out */}
        <AnimatePresence>
          {!candlesBlown && (
            <motion.div
              exit={{ opacity: 0, scale: 0, y: -20 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute top-[10%] left-0 w-full flex justify-center gap-4 text-3xl"
            >
              <div className="animate-bounce" style={{ animationDelay: '0ms' }}>🔥</div>
              <div className="animate-bounce" style={{ animationDelay: '200ms', transform: 'translateY(-10px)' }}>🔥</div>
              <div className="animate-bounce" style={{ animationDelay: '400ms' }}>🔥</div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Small hint text */}
        <AnimatePresence>
          {!candlesBlown && (
            <motion.div 
              exit={{ opacity: 0 }}
              className="absolute -bottom-8 w-full text-center text-sm font-sans text-white/50 animate-pulse"
            >
              Click to blow out the candles
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};
