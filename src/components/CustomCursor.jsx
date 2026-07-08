import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [trails, setTrails] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    let trailId = 0;

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Add a trail every few pixels (throttled by random chance to not overload)
      if (Math.random() > 0.5) {
        setTrails(prev => [...prev, {
          id: trailId++,
          x: e.clientX,
          y: e.clientY,
          createdAt: Date.now()
        }].slice(-15)); // Keep max 15 trails to avoid performance issues
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const cleanupInterval = setInterval(() => {
      const now = Date.now();
      setTrails(prev => prev.filter(t => now - t.createdAt < 1000));
    }, 100);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(cleanupInterval);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      <div 
        className="fixed top-0 left-0 w-4 h-4 pointer-events-none z-[9999] text-xl transform -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_8px_rgba(255,77,136,0.8)]"
        style={{ left: mousePosition.x, top: mousePosition.y }}
      >
        💖
      </div>
      <AnimatePresence>
        {trails.map(trail => (
          <motion.div
            key={trail.id}
            initial={{ opacity: 0.8, scale: 0.5, y: trail.y, x: trail.x }}
            animate={{ opacity: 0, scale: 0, y: trail.y + 20 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fixed top-0 left-0 pointer-events-none z-[9998] text-sm text-brand-pink drop-shadow-[0_0_5px_rgba(255,77,136,0.8)]"
            style={{ transform: 'translate(-50%, -50%)' }}
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  );
};
