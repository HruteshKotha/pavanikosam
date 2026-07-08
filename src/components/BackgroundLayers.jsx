import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

// Reusable component for floating hearts/particles
export const FloatingElements = ({ count, type }) => {
  const [elements, setElements] = useState([]);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const actualCount = isMobile ? Math.max(1, Math.ceil(count / 2)) : count;

    const newElements = Array.from({ length: actualCount }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * (type === 'star' ? 3 : 20) + 5,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5,
    }));
    setElements(newElements);
  }, [count, type]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {elements.map((el) => (
        <motion.div
          key={el.id}
          className="absolute"
          initial={{
            x: `${el.x}vw`,
            y: '100vh',
            opacity: 0,
            scale: type === 'star' ? Math.random() * 0.5 + 0.5 : 1
          }}
          animate={{
            y: '-10vh',
            opacity: [0, 1, 1, 0],
            rotate: type === 'heart' ? [0, 45, -45, 0] : 0
          }}
          transition={{
            duration: el.duration,
            repeat: Infinity,
            delay: el.delay,
            ease: "linear"
          }}
          style={{
            width: el.size,
            height: el.size,
            left: `${el.x}%`,
          }}
        >
          {type === 'heart' ? '❤️' 
            : type === 'star' ? '✨' 
            : type === 'petal' ? '🌸' 
            : type === 'cherry-blossom' ? '💮'
            : type === 'firefly' ? '✨' // using ✨ with intense glow in CSS or just a yellow circle
            : '🦋'}
        </motion.div>
      ))}
    </div>
  );
};

export const BackgroundLayers = ({ variant = 'home' }) => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Base Gradient */}
      <div 
        className={`absolute inset-0 transition-colors duration-1000 ${
          variant === 'home' 
            ? 'bg-gradient-to-b from-indigo-950 via-purple-900 to-black' 
            : 'bg-gradient-to-br from-pink-900 via-purple-900 to-indigo-950'
        }`}
      />

      {/* Aurora / Moon / Clouds for Home */}
      {variant === 'home' && (
        <>
          <div className="absolute top-10 right-20 w-32 h-32 rounded-full bg-white/80 blur-[2px] shadow-[0_0_100px_40px_rgba(255,255,255,0.4)]" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-screen" />
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-purple-500/10 to-transparent animate-pulse-glow" />
        </>
      )}

      {/* Shared Elements */}
      <FloatingElements count={30} type="star" />
      <FloatingElements count={10} type="heart" />
      <FloatingElements count={15} type="firefly" />
      <FloatingElements count={5} type="butterfly" />
      
      {/* Specific Elements for Message Page */}
      {variant === 'message' && (
        <>
          <FloatingElements count={20} type="petal" />
          <FloatingElements count={15} type="cherry-blossom" />
        </>
      )}
    </div>
  );
};
