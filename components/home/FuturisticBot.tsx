import React from 'react';
import { motion } from 'framer-motion';

const FuturisticBot: React.FC = () => {
  return (
    <motion.div 
      className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] flex items-center justify-center"
      animate={{ y: [0, -15, 0] }}
      transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
    >
      {/* Glow Effect */}
      <div className="absolute w-full h-full bg-cyan-400/30 rounded-full blur-3xl" />

      {/* Outer Ring 1 */}
      <motion.div
        className="absolute w-full h-full border-2 border-cyan-400/50 rounded-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: 360 }}
        transition={{ duration: 20, ease: 'linear', repeat: Infinity }}
      />
      
      {/* Outer Ring 2 (tilted) */}
      <motion.div
        className="absolute w-full h-full border-2 border-blue-500/50 rounded-full"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(70deg)' }}
        animate={{ rotateZ: 360 }}
        transition={{ duration: 15, ease: 'linear', repeat: Infinity }}
      />

      {/* Core Sphere */}
      <motion.div
        className="relative w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-radial from-slate-500 via-blue-800 to-slate-900 overflow-hidden"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3, ease: 'easeInOut', repeat: Infinity }}
      >
        <div className="absolute inset-0 rounded-full border-2 border-cyan-300/50" />
        {/* Inner reflection/texture */}
        <motion.div 
          className="absolute top-1/2 left-1/2 w-48 h-1 bg-cyan-200/50 rounded-full blur-sm"
          animate={{
            width: ['10rem', '2rem', '10rem'],
            opacity: [0.8, 0.3, 0.8]
          }}
          transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity, delay: 1 }}
        />
        <div className="absolute w-[300px] h-[300px] bg-white/5 -top-24 -left-20 rotate-45 rounded-full" />
      </motion.div>
    </motion.div>
  );
};

export default FuturisticBot;