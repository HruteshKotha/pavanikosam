import { useState, useRef } from 'react';
import { Music, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

export const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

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
      className="fixed top-6 right-6 z-50"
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
        {isPlaying ? <Music className="w-5 h-5 animate-pulse" /> : <VolumeX className="w-5 h-5" />}
        <span className="font-sans text-sm font-medium">{isPlaying ? 'Pause Music' : 'Play Music'}</span>
      </button>
    </motion.div>
  );
};
