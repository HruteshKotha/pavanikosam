import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { BackgroundLayers } from '../components/BackgroundLayers';
import { MusicPlayer } from '../components/MusicPlayer';
import { InteractiveMoon } from '../components/InteractiveMoon';
import { FloatingQuotes } from '../components/FloatingQuotes';
import { BirthdayCake } from '../components/BirthdayCake';
import { Signature } from '../components/Signature';
import { SecretPopup } from '../components/SecretPopup';

const paragraphs = [
  "🎂✨ Happy Birthday to Someone Who Will Always Be Special to Me ❤️",
  "I know Konni rojula nunchi mana madhya antha mundula ledhani naaku telusu. And andhulo naa thapulu kuda unnai ani naaku telusu. Nijam ga avi annitiki really sorry raa ninnu ala hurt chesinandhuku.",
  "And nuvu ippudu nee personal problem tho chala badha paduthunav ani ardham chesukogalanu. Niku complete ga cure avalani wish chesthunna.",
  "Eroju mana past gurinchi matladi nee special day spoil cheyali ani message cheyaledhu le raa.",
  "Nijaniki eroju niku first wish chese vallalo nenu kuda undali ani anukuntunna raa, because nuvu naa message chudatam valla nee cute and chubby face lo oka chinna smile ochina naaku adhi chala biggest happiness esthundi raa.",
  "Mana madhya malli inthaku mundhula last summer lo nuvu natho matladinatu matladuthavo ledho telidhu. But nuvu naaku malli oka chance ichi mundhula unte nenu ninnu eppatiki cherish chesukunta raa.",
  "Nuvu eppatiki naa love topic tho ibbandi pade laga cheyanu raa... Promise.",
  "And ninnu eppudu nee pakkane unta...\nNiku ye problem vachina support cheyadaniki...",
  "TODAY,\nTOMORROW,\nFOREVER\nAND\nALWAYS ❤️♾️",
  "No matter what happens,\nYou'll always have a special place in my heart.",
  "Happy Birthday once again. 🎂🤍",
  "Oka roju malli mana madhya unna dooram antha taggi...",
  "Mundhula nee pakkana undi...",
  "Kalisi navvukuntu...",
  "Inka chala beautiful memories create chese chance vastundani hope chesthunna Pavani ❤️",
  "Take care...\nKeep smiling ❤️"
];

const TypewriterParagraph = ({ text, onComplete }) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;
    const intervalId = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i === text.length) {
        clearInterval(intervalId);
        setTimeout(onComplete, 1500); // Pause before next paragraph
      }
    }, 50); // Typing speed
    return () => clearInterval(intervalId);
  }, [text, onComplete]);

  return (
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-lg md:text-xl leading-relaxed text-white/90 whitespace-pre-wrap font-sans"
    >
      {displayedText}
      <span className="animate-pulse">|</span>
    </motion.p>
  );
};

export default function MessagePage() {
  const [currentParagraphIndex, setCurrentParagraphIndex] = useState(0);
  const [messageFinished, setMessageFinished] = useState(false);
  const [showFinale, setShowFinale] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    // Auto-scroll to bottom as new text appears
    if (bottomRef.current && !messageFinished) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [currentParagraphIndex, messageFinished]);

  const handleParagraphComplete = () => {
    if (currentParagraphIndex < paragraphs.length - 1) {
      setCurrentParagraphIndex(prev => prev + 1);
    } else {
      setTimeout(() => setMessageFinished(true), 2000);
    }
  };

  const handleBlowCandles = () => {
    setShowFinale(true);
  };

  useEffect(() => {
    if (showFinale) {
      // Fireworks for 10 seconds
      const duration = 10 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min, max) => Math.random() * (max - min) + min;

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
      }, 250);
    }
  }, [showFinale]);

  const progress = showFinale || messageFinished ? 100 : ((currentParagraphIndex) / paragraphs.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative min-h-screen flex flex-col items-center justify-start overflow-x-hidden pt-20 pb-40 md:pb-32"
    >
      <BackgroundLayers variant="message" />
      <InteractiveMoon />
      <FloatingQuotes />
      <MusicPlayer />

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-white/10 z-50">
        <motion.div 
          className="h-full bg-brand-pink shadow-[0_0_10px_#ff4d88]"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Main Content Area */}
      <div className="z-10 w-full max-w-3xl px-4 flex flex-col items-center">
        
        {/* Finale Heading */}
        <AnimatePresence>
          {showFinale && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5 }}
              className="text-center mb-10"
            >
              <h2 className="text-4xl md:text-6xl font-cursive text-brand-pink text-glow mb-4">
                ❤️ Forever Grateful For You ❤️
              </h2>
              <h3 className="text-2xl md:text-4xl font-sans text-white text-glow-gold font-light">
                ✨ Happy Birthday Pavani ✨
              </h3>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Message Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="w-full relative"
        >
          {/* Golden glow behind card */}
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500/20 via-brand-pink/20 to-purple-500/20 rounded-2xl blur-xl animate-pulse-glow pointer-events-none" />
          
          <div className="relative glass-card p-6 md:p-12 flex flex-col gap-8 shadow-[0_0_50px_rgba(255,77,136,0.2)] border-amber-300/30 mb-12">
            {paragraphs.slice(0, currentParagraphIndex + 1).map((p, index) => (
              <div key={index}>
                {index === currentParagraphIndex && !messageFinished ? (
                  <TypewriterParagraph text={p} onComplete={handleParagraphComplete} />
                ) : (
                  <p className="text-lg md:text-xl leading-relaxed text-white/90 whitespace-pre-wrap font-sans opacity-80">
                    {p}
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Cake and Finale Trigger */}
        <AnimatePresence>
          {messageFinished && !showFinale && (
            <BirthdayCake onBlowCandles={handleBlowCandles} />
          )}
        </AnimatePresence>

        {/* Memories & Signature */}
        <AnimatePresence>
          {showFinale && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 2 }}
              className="w-full flex flex-col items-center"
            >
              <Signature />
              <SecretPopup />
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={bottomRef} className="h-48 md:h-32" />
      </div>
    </motion.div>
  );
}
