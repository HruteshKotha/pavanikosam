import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BackgroundLayers } from '../components/BackgroundLayers';

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 5000); // Wait for both lines to fade in + reading time
    return () => clearTimeout(timer);
  }, []);

  const handleHeartClick = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      navigate('/envelope');
    }, 2500); // wait for transition animation
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <BackgroundLayers variant="home" />

      <AnimatePresence>
        {showSplash && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 z-[100] bg-black flex flex-col items-center justify-center gap-6 px-4 text-center"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="font-cursive text-3xl md:text-5xl text-brand-pink text-glow"
            >
              Hi Pavani... ❤️
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="font-sans font-light tracking-wide text-lg md:text-2xl text-white/90"
            >
              This little surprise was made especially for you...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!showSplash && !isTransitioning && (
          <motion.div
            key="home-content"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="z-10 flex flex-col items-center justify-center text-center px-4"
          >
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1.5 }}
              className="animate-float mb-12"
            >
              <span className="font-cursive text-5xl md:text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-brand-pink via-white to-brand-purple shine-text text-glow block mb-4">
                ✨ Happiest Birthday
              </span>
              <span className="font-sans font-semibold text-4xl md:text-6xl tracking-wider text-white text-glow">
                Pavani ❤️ ✨
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 2 }}
              className="flex flex-col items-center gap-6"
            >
              <p className="font-sans text-lg md:text-xl text-white/80 tracking-wide font-light">
                If you want to hear more... <br /> Click the heart ❤️
              </p>

              <motion.button
                onClick={handleHeartClick}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="group relative"
              >
                <div className="absolute -inset-4 bg-brand-pink/20 rounded-full blur-xl group-hover:bg-brand-pink/40 transition-colors duration-500 animate-pulse-glow" />
                <div className="relative glass-card p-6 rounded-full flex items-center justify-center w-24 h-24 md:w-32 md:h-32 border-brand-pink/30 hover:border-brand-pink/60 transition-colors group-hover:shadow-[0_0_40px_rgba(255,77,136,0.5)]">
                  <span className="text-4xl md:text-6xl group-hover:animate-ping absolute opacity-50">❤️</span>
                  <span className="text-4xl md:text-6xl relative z-10 animate-pulse">❤️</span>
                </div>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            key="transition"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 100, opacity: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute z-50 w-10 h-10 bg-white rounded-full flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 0.01 }}
              transition={{ delay: 0.5 }}
              className="text-[0.5px] font-sans text-brand-pink whitespace-nowrap"
            >
              Opening a little surprise...
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
