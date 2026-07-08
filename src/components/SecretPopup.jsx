import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const SecretPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="w-full flex justify-center py-10 opacity-30 hover:opacity-100 transition-opacity">
        <button 
          onClick={() => setIsOpen(true)}
          className="text-xl animate-pulse cursor-pointer hover:scale-125 transition-transform"
          aria-label="Secret surprise"
        >
          💖
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              className="relative w-full max-w-lg glass-card p-8 md:p-12 border-brand-pink/30 shadow-[0_0_50px_rgba(255,77,136,0.3)] flex flex-col items-center text-center gap-6"
            >
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 -mt-4 -mr-4 text-3xl animate-float" style={{ animationDelay: '0s' }}>❤️</div>
              <div className="absolute bottom-0 left-0 -mb-4 -ml-4 text-2xl animate-float" style={{ animationDelay: '1s' }}>✨</div>
              
              <h3 className="text-3xl font-cursive text-brand-pink text-glow">
                ✨ One Last Thing... ❤️
              </h3>
              
              <p className="font-sans text-white/90 text-lg leading-relaxed">
                No matter how much time passes, <br/>
                I will always be grateful that our paths crossed.
              </p>
              
              <p className="font-sans text-white/90 text-lg leading-relaxed">
                I hope this birthday brings you happiness, good health, peace, and countless beautiful memories.
              </p>
              
              <p className="font-sans text-white/90 text-lg leading-relaxed font-semibold">
                Keep smiling... because your smile has always been special. ❤️
              </p>

              <button
                onClick={() => setIsOpen(false)}
                className="mt-4 px-6 py-2 rounded-full border border-brand-pink/50 bg-brand-pink/10 hover:bg-brand-pink/20 transition-colors text-white/80 hover:text-white"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
