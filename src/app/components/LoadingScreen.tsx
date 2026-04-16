import { motion } from 'motion/react';

/**
 * Loading screen component shown while presentation initializes
 */
export function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
    >
      <div className="flex flex-col items-center gap-6">
        {/* Animated skull icon */}
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="text-[#d32f2f] text-6xl"
        >
          ☠
        </motion.div>
        
        {/* Loading text */}
        <div className="flex flex-col items-center gap-2">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-lg font-['Liberation_Mono',monospace]"
          >
            INITIALIZING PRESENTATION
          </motion.p>
          
          {/* Loading bar */}
          <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#d32f2f] to-transparent"
            />
          </div>
        </div>
        
        {/* Hint text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 0.5 }}
          className="text-white/40 text-xs font-['Liberation_Mono',monospace] mt-4"
        >
          SONY_HACK.INTEL
        </motion.p>
      </div>
    </motion.div>
  );
}
