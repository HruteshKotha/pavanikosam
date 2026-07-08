import { motion } from 'framer-motion';

export const Signature = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="text-center mt-20 mb-10 w-full flex flex-col items-center"
    >
      <div className="w-full max-w-md h-px bg-white/20 mb-6" />
      
      {/* Handwriting reveal simulation */}
      <motion.div
        initial={{ clipPath: 'inset(0 100% 0 0)' }}
        animate={{ clipPath: 'inset(0 0 0 0)' }}
        transition={{ duration: 3, ease: "easeInOut" }}
        className="overflow-hidden py-4"
      >
        <p className="text-3xl md:text-5xl lg:text-6xl font-cursive text-brand-pink text-glow px-4 leading-relaxed whitespace-nowrap">
          Made with ❤️ by Hrutesh
        </p>
      </motion.div>

      <div className="w-full max-w-md h-px bg-white/20 mt-6 mb-8" />

      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1.5 }}
        className="text-sm md:text-base lg:text-lg font-sans text-white/60 max-w-lg px-4 leading-relaxed"
      >
        Thank you for taking the time to read this. <br className="hidden md:block" /> Wishing you a year full of happiness, good health, and beautiful memories. ❤️
      </motion.p>
    </motion.div>
  );
};
