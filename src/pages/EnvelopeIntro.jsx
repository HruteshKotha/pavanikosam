import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BackgroundLayers } from '../components/BackgroundLayers';
import { MusicPlayer } from '../components/MusicPlayer';

export default function EnvelopeIntro() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(() => {
      navigate('/message');
    }, 3000); // Wait for open animation
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <BackgroundLayers variant="home" />
      <MusicPlayer />

      <AnimatePresence>
        {!isOpen ? (
          <motion.div
            key="envelope-closed"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.2, filter: 'blur(10px)' }}
            transition={{ duration: 1.5 }}
            className="relative cursor-pointer group animate-float"
            onClick={handleOpen}
          >
            {/* Outer Glow */}
            <div className="absolute -inset-10 bg-brand-pink/20 rounded-full blur-3xl group-hover:bg-brand-pink/40 transition-colors duration-500 animate-pulse-glow" />
            
            {/* The Envelope */}
            <div className="relative w-80 h-52 bg-white/10 backdrop-blur-md border border-white/30 shadow-[0_0_50px_rgba(255,77,136,0.3)] rounded-lg overflow-hidden flex items-center justify-center">
              {/* Flap lines to make it look like an envelope */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" viewBox="0 0 320 208" preserveAspectRatio="none">
                <path d="M0,0 L160,104 L320,0" stroke="white" strokeWidth="2" fill="none" />
                <path d="M0,208 L160,104 L320,208" stroke="white" strokeWidth="2" fill="none" />
              </svg>
              
              <div className="text-center z-10 px-4">
                <h3 className="text-2xl font-cursive text-brand-pink text-glow mb-2">
                  🎁 A Birthday Surprise For Pavani ✨
                </h3>
                <p className="text-sm font-sans text-white/70 animate-pulse">
                  Click to open
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="envelope-opened"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute z-50 flex items-center justify-center"
          >
            <div className="relative w-80 h-52">
              {/* Envelope Back */}
              <div className="absolute inset-0 bg-white/20 backdrop-blur-md rounded-lg" />
              
              {/* The Letter sliding out */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: -100, opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.2 }}
                className="absolute inset-x-4 top-4 bottom-4 bg-white rounded shadow-lg flex items-start justify-center pt-8"
              >
                <div className="w-16 h-px bg-brand-pink/30 mb-2" />
                <div className="w-24 h-px bg-brand-pink/20" />
              </motion.div>

              {/* Envelope Front Flap (Open) */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={{ rotateX: 180 }}
                transition={{ duration: 1 }}
                style={{ transformOrigin: 'top' }}
                className="absolute top-0 inset-x-0 h-1/2 bg-white/30 backdrop-blur-md rounded-t-lg border-b border-white/20"
              />
              
              {/* Envelope Front Body */}
              <div className="absolute bottom-0 inset-x-0 h-full bg-white/10 backdrop-blur-sm rounded-lg" style={{ clipPath: 'polygon(0 0, 50% 50%, 100% 0, 100% 100%, 0 100%)' }} />
            </div>

            {/* Sparkles explosion */}
            <motion.div
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 3, opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="absolute text-4xl"
            >
              ✨
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
