import { useState, useRef, useEffect } from 'react';
import { Music, VolumeX, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [showVolume, setShowVolume] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 1 }}
      className="fixed top-6 left-6 z-50 flex items-center gap-2"
      onMouseEnter={() => setShowVolume(true)}
      onMouseLeave={() => setShowVolume(false)}
    >
      <audio 
        ref={audioRef} 
        loop 
        src="https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3" 
      />
      
      <button
        onClick={togglePlay}
        className="glass-card px-4 py-2 rounded-full hover:scale-105 transition-transform flex items-center justify-center gap-2 text-white/80 hover:text-white"
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? <Music className="w-5 h-5 animate-pulse text-brand-pink" /> : <VolumeX className="w-5 h-5" />}
        <span className="font-sans text-sm font-medium">{isPlaying ? 'Pause Music' : 'Play Music'}</span>
      </button>

      <AnimatePresence>
        {showVolume && (
          <motion.div
            initial={{ opacity: 0, width: 0, x: -10 }}
            animate={{ opacity: 1, width: 'auto', x: 0 }}
            exit={{ opacity: 0, width: 0, x: -10 }}
            className="glass-card px-4 py-2 rounded-full flex items-center gap-2 overflow-hidden"
          >
            <Volume2 className="w-4 h-4 text-white/80" />
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 accent-brand-pink"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
