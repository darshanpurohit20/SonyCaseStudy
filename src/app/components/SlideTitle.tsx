import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

/**
 * Slide title overlay that appears briefly during transitions
 */
export function SlideTitle({ title, slideNumber }: { title: string; slideNumber: number }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    setShow(true);
    const timer = setTimeout(() => {
      setShow(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [slideNumber]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="fixed top-8 left-1/2 -translate-x-1/2 z-50 bg-black/90 backdrop-blur-sm px-8 py-3 rounded-lg border border-[#d32f2f]/30"
        >
          <div className="flex items-center gap-3">
            <span className="text-[#d32f2f] text-xs font-['Liberation_Mono',monospace] uppercase tracking-wider">
              {String(slideNumber).padStart(2, '0')}
            </span>
            <div className="w-px h-4 bg-[#d32f2f]/50" />
            <span className="text-white text-sm font-['Liberation_Mono',monospace]">
              {title}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
