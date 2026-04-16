import { motion } from 'motion/react';

/**
 * Glitch overlay effect for hack-related slide transitions
 */
export function GlitchEffect({ show }: { show: boolean }) {
  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0] }}
      transition={{ duration: 0.3, times: [0, 0.5, 1] }}
      className="fixed inset-0 z-[60] pointer-events-none"
    >
      {/* Red glitch bars */}
      <motion.div
        animate={{
          opacity: [0, 0.7, 0],
          scaleY: [1, 1.2, 1],
        }}
        transition={{
          duration: 0.15,
          times: [0, 0.5, 1],
        }}
        className="absolute inset-0 bg-[#d32f2f] mix-blend-screen"
        style={{
          clipPath: 'polygon(0 20%, 100% 20%, 100% 22%, 0 22%)',
        }}
      />
      
      <motion.div
        animate={{
          opacity: [0, 0.5, 0],
          scaleY: [1, 1.1, 1],
        }}
        transition={{
          duration: 0.2,
          times: [0, 0.5, 1],
          delay: 0.05,
        }}
        className="absolute inset-0 bg-[#d32f2f] mix-blend-screen"
        style={{
          clipPath: 'polygon(0 65%, 100% 65%, 100% 68%, 0 68%)',
        }}
      />

      {/* RGB split effect */}
      <motion.div
        animate={{
          x: [-5, 5, 0],
          opacity: [0.3, 0.6, 0],
        }}
        transition={{
          duration: 0.2,
        }}
        className="absolute inset-0 bg-red-500 mix-blend-screen opacity-30"
      />
      
      <motion.div
        animate={{
          x: [5, -5, 0],
          opacity: [0.3, 0.6, 0],
        }}
        transition={{
          duration: 0.2,
        }}
        className="absolute inset-0 bg-cyan-500 mix-blend-screen opacity-30"
      />
    </motion.div>
  );
}
