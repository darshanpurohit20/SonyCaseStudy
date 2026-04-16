import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Slide1TheHookUltraCinematicAnimated from '../imports/Slide1TheHookUltraCinematicAnimated/Slide1TheHookUltraCinematicAnimated';
import Slide2IntroductionV3Cinematic from '../imports/Slide2IntroductionV3Cinematic/Slide2IntroductionV3Cinematic';
import Slide3BackgroundAnimated from '../imports/Slide3BackgroundAnimated/Slide3BackgroundAnimated';
import Slide4TimelineCinematic from '../imports/Slide4TimelineCinematic/Slide4TimelineCinematic';
import Slide5TheKillChainAnimated from '../imports/Slide5TheKillChainAnimated/Slide5TheKillChainAnimated';
import Slide6ImpactCinematic from '../imports/Slide6ImpactCinematic/Slide6ImpactCinematic';
import Slide7Response from '../imports/Slide7Response/Slide7Response';
import Slide8LessonsLearnedV3Cinematic from '../imports/Slide8LessonsLearnedV3Cinematic/Slide8LessonsLearnedV3Cinematic';
import Slide9ConclusionUltraCinematicAnimated from '../imports/Slide9ConclusionUltraCinematicAnimated/Slide9ConclusionUltraCinematicAnimated';
import Slide10QAAnimated from '../imports/Slide10QAAnimated/Slide10QAAnimated';
import { BackgroundEffect } from './components/BackgroundEffect';
import { GlitchEffect } from './components/GlitchEffect';
import { SlideTitle } from './components/SlideTitle';

// Define all slides with metadata
const slides = [
  { 
    Component: Slide1TheHookUltraCinematicAnimated, 
    title: 'The Hook',
    useGlitch: true // Hack-related slide
  },
  { 
    Component: Slide2IntroductionV3Cinematic, 
    title: 'Introduction',
    useGlitch: false
  },
  { 
    Component: Slide3BackgroundAnimated, 
    title: 'Background',
    useGlitch: true // Hack-related slide
  },
  { 
    Component: Slide4TimelineCinematic, 
    title: 'Timeline',
    useGlitch: false
  },
  { 
    Component: Slide5TheKillChainAnimated, 
    title: 'The Kill Chain',
    useGlitch: true // Hack-related slide
  },
  { 
    Component: Slide6ImpactCinematic, 
    title: 'Impact',
    useGlitch: false
  },
  { 
    Component: Slide7Response, 
    title: 'Response',
    useGlitch: false
  },
  { 
    Component: Slide8LessonsLearnedV3Cinematic, 
    title: 'Lessons Learned',
    useGlitch: false
  },
  { 
    Component: Slide9ConclusionUltraCinematicAnimated, 
    title: 'Conclusion',
    useGlitch: false
  },
  { 
    Component: Slide10QAAnimated, 
    title: 'Q&A',
    useGlitch: false
  },
];

// Glitch animation variants for hack-related slides
const glitchVariants = {
  initial: { 
    opacity: 0,
    x: -20,
    scale: 0.98,
    filter: 'blur(4px)',
  },
  animate: { 
    opacity: 1,
    x: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.6,
      ease: [0.43, 0.13, 0.23, 0.96],
    }
  },
  exit: { 
    opacity: 0,
    x: 20,
    scale: 1.02,
    filter: 'blur(4px)',
    transition: {
      duration: 0.4,
      ease: [0.43, 0.13, 0.23, 0.96],
    }
  }
};

// Normal slide transition variants
const slideVariants = {
  initial: { 
    opacity: 0,
    y: 20,
    scale: 0.96,
  },
  animate: { 
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.43, 0.13, 0.23, 0.96],
    }
  },
  exit: { 
    opacity: 0,
    y: -20,
    scale: 1.04,
    transition: {
      duration: 0.5,
      ease: [0.43, 0.13, 0.23, 0.96],
    }
  }
};

// Progress indicator component
function ProgressIndicator({ current, total }: { current: number; total: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="fixed bottom-8 right-8 z-50 flex items-center gap-4 bg-black/80 backdrop-blur-sm px-6 py-3 rounded-full border border-[#d32f2f]/20"
    >
      <span className="text-white/60 text-sm font-['Liberation_Mono',monospace]">
        Slide {current + 1} / {total}
      </span>
      <div className="flex gap-1.5">
        {Array.from({ length: total }).map((_, index) => (
          <motion.div
            key={index}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === current 
                ? 'w-8 bg-[#d32f2f]' 
                : index < current 
                ? 'w-1.5 bg-[#d32f2f]/50' 
                : 'w-1.5 bg-white/20'
            }`}
            initial={false}
            animate={{
              scale: index === current ? 1.1 : 1,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}

// Keyboard hint overlay
function KeyboardHints({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-8 left-8 z-50 bg-black/80 backdrop-blur-sm px-6 py-4 rounded-lg border border-[#d32f2f]/20"
        >
          <div className="flex flex-col gap-2 text-sm font-['Liberation_Mono',monospace]">
            <div className="flex items-center gap-3">
              <kbd className="px-2 py-1 bg-white/10 rounded text-white/80 text-xs">←</kbd>
              <kbd className="px-2 py-1 bg-white/10 rounded text-white/80 text-xs">→</kbd>
              <span className="text-white/60">Navigate slides</span>
            </div>
            <div className="flex items-center gap-3">
              <kbd className="px-2 py-1 bg-white/10 rounded text-white/80 text-xs">H</kbd>
              <span className="text-white/60">Toggle hints</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showHints, setShowHints] = useState(true);
  const [direction, setDirection] = useState(0); // 1 for next, -1 for prev
  const [showGlitch, setShowGlitch] = useState(false);

  // Auto-hide hints after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowHints(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const goToNextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      const nextSlideData = slides[currentSlide + 1];
      if (nextSlideData.useGlitch) {
        setShowGlitch(true);
        setTimeout(() => setShowGlitch(false), 300);
      }
      setDirection(1);
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide]);

  const goToPrevSlide = useCallback(() => {
    if (currentSlide > 0) {
      const prevSlideData = slides[currentSlide - 1];
      if (prevSlideData.useGlitch) {
        setShowGlitch(true);
        setTimeout(() => setShowGlitch(false), 300);
      }
      setDirection(-1);
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  const toggleHints = useCallback(() => {
    setShowHints(prev => !prev);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
        case 'PageDown':
          e.preventDefault();
          goToNextSlide();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault();
          goToPrevSlide();
          break;
        case 'Home':
          e.preventDefault();
          setDirection(-1);
          setCurrentSlide(0);
          break;
        case 'End':
          e.preventDefault();
          setDirection(1);
          setCurrentSlide(slides.length - 1);
          break;
        case 'h':
        case 'H':
          e.preventDefault();
          toggleHints();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNextSlide, goToPrevSlide, toggleHints]);

  // Wheel navigation (with debounce)
  useEffect(() => {
    let wheelTimeout: NodeJS.Timeout;
    let isScrolling = false;

    const handleWheel = (e: WheelEvent) => {
      if (isScrolling) return;

      if (Math.abs(e.deltaY) > 50) {
        isScrolling = true;
        if (e.deltaY > 0) {
          goToNextSlide();
        } else {
          goToPrevSlide();
        }

        clearTimeout(wheelTimeout);
        wheelTimeout = setTimeout(() => {
          isScrolling = false;
        }, 800);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => {
      window.removeEventListener('wheel', handleWheel);
      clearTimeout(wheelTimeout);
    };
  }, [goToNextSlide, goToPrevSlide]);

  const currentSlideData = slides[currentSlide];
  const CurrentSlideComponent = currentSlideData.Component;
  const variants = currentSlideData.useGlitch ? glitchVariants : slideVariants;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      {/* Main slide container */}
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="absolute inset-0 w-full h-full"
        >
          <CurrentSlideComponent />
        </motion.div>
      </AnimatePresence>

      {/* Navigation areas (click to navigate) */}
      {currentSlide > 0 && (
        <div
          onClick={goToPrevSlide}
          className="fixed left-0 top-0 bottom-0 w-24 z-40 cursor-pointer hover:bg-white/5 transition-colors duration-300"
          aria-label="Previous slide"
        />
      )}
      {currentSlide < slides.length - 1 && (
        <div
          onClick={goToNextSlide}
          className="fixed right-0 top-0 bottom-0 w-24 z-40 cursor-pointer hover:bg-white/5 transition-colors duration-300"
          aria-label="Next slide"
        />
      )}

      {/* Progress indicator */}
      <ProgressIndicator current={currentSlide} total={slides.length} />

      {/* Keyboard hints */}
      <KeyboardHints show={showHints} />

      {/* Background effect */}
      <BackgroundEffect />

      {/* Glitch effect */}
      <GlitchEffect show={showGlitch} />

      {/* Slide title */}
      <SlideTitle title={currentSlideData.title} slideNumber={currentSlide + 1} />
    </div>
  );
}