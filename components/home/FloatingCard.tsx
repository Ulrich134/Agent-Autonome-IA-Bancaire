
import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { SparklesIcon } from '../icons/SparklesIcon';

const FloatingCard: React.FC = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-200, 200], [25, -25]);
  const rotateY = useTransform(x, [-200, 200], [-25, 25]);
  
  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    x.set(mouseX - width / 2);
    y.set(mouseY - height / 2);
  };
  
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };
  
  const motionProps: any = {
      style: {
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      },
      animate: {
        y: [0, -10, 0],
        transition: {
          duration: 4,
          ease: "easeInOut",
          repeat: Infinity,
        }
      },
      transition: { type: 'spring', stiffness: 300, damping: 20 },
  };

  return (
    <div className="perspective-container w-[350px] h-60 flex items-center justify-center" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <motion.div
        {...motionProps}
        className="relative w-full h-full rounded-2xl shadow-2xl shadow-blue-500/20"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white flex flex-col justify-between">
            {/* Glossy effect */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-2xl pointer-events-none">
                <div className="absolute w-[500px] h-[500px] bg-white/5 -top-48 -left-52 rotate-45 rounded-full" />
            </div>

            <div className="relative flex justify-between items-center">
                <h3 className="font-bold text-xl tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-cyan-400">Aura Bank</h3>
                <SparklesIcon className="w-7 h-7 text-blue-400" />
            </div>
            <div className="relative text-left">
                <p className="font-mono text-xl tracking-widest">
                    4000 1234 5678 9010
                </p>
                <div className="flex justify-between items-end mt-2">
                    <p className="uppercase font-semibold tracking-wider text-sm">
                        IA Banking
                    </p>
                    <p className="font-mono text-sm">
                        01/30
                    </p>
                </div>
            </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FloatingCard;
