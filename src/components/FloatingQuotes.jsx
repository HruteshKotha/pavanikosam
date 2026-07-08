import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const quotes = [
  "Keep Smiling ❤️",
  "You are Amazing ✨",
  "Have a Wonderful Birthday 🎂",
  "Wishing You Endless Happiness 🌸",
  "Never stop dreaming 💫",
  "You deserve the world 🌍"
];

export const FloatingQuotes = () => {
  const [activeQuote, setActiveQuote] = useState(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    
    const showRandomQuote = () => {
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      const startX = Math.random() > 0.5 ? -20 : 120; // Start left or right
      const endX = startX === -20 ? 120 : -20;
      const yPos = Math.random() * 60 + 20; // 20% to 80% height

      setActiveQuote({
        text: randomQuote,
        startX: `${startX}vw`,
        endX: `${endX}vw`,
        y: `${yPos}vh`,
        duration: isMobile ? 15 : 25 // Slower on desktop
      });

      // Remove after duration
      setTimeout(() => setActiveQuote(null), (isMobile ? 15 : 25) * 1000);
    };

    // Show a quote every 30 seconds
    const intervalId = setInterval(showRandomQuote, 30000);
    
    // Show first quote after 10 seconds
    const timeoutId = setTimeout(showRandomQuote, 10000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <AnimatePresence>
      {activeQuote && (
        <motion.div
          key={activeQuote.text}
          initial={{ opacity: 0, x: activeQuote.startX, y: activeQuote.y }}
          animate={{ 
            opacity: [0, 1, 1, 0], 
            x: activeQuote.endX,
            y: `calc(${activeQuote.y} - 20px)` 
          }}
          exit={{ opacity: 0 }}
          transition={{ 
            duration: activeQuote.duration, 
            ease: "linear",
            opacity: { times: [0, 0.1, 0.9, 1] }
          }}
          className="fixed pointer-events-none z-20 font-cursive text-2xl md:text-3xl text-brand-pink text-glow whitespace-nowrap"
        >
          {activeQuote.text}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
