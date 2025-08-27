import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { SparklesIcon } from '../icons/SparklesIcon';
import FuturisticBot from './FuturisticBot';

interface HomePageProps {
  onStart: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onStart }) => {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white overflow-hidden p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-900/50 to-slate-900 z-0"></div>
      <div className="absolute -top-40 -left-40 w-[30rem] h-[30rem] md:w-[50rem] md:h-[50rem] bg-blue-600/20 rounded-full blur-[150px] animate-[futuristic-pulse_15s_ease-in-out_infinite]"></div>
      <div className="absolute -bottom-40 -right-40 w-[30rem] h-[30rem] md:w-[50rem] md:h-[50rem] bg-cyan-400/10 rounded-full blur-[150px] animate-[futuristic-pulse_20s_ease-in-out_infinite_reverse]"></div>
      
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:36px_36px]"></div>


      <main className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-24 w-full max-w-6xl mx-auto">
        <motion.div 
          className="lg:w-1/2 text-center lg:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 bg-blue-400/10 px-3 py-1 rounded-full mb-4 border border-blue-400/20">
            <SparklesIcon className="w-5 h-5 text-blue-400" />
            <span className="font-semibold text-blue-300">Bienvenue chez Aura Bank</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4">
            Votre avenir financier,
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 mt-2">
              réinventé par l'IA.
            </span>
          </h1>
          <p className="max-w-xl mx-auto lg:mx-0 text-lg text-slate-400 mb-8">
            Gérez vos finances comme jamais auparavant. Aura Bank est votre assistant personnel intelligent, simplifiant chaque transaction et vous offrant des conseils personnalisés en temps réel.
          </p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
          >
            <Button onClick={onStart} variant="primary">
                Commencer l'expérience
            </Button>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="lg:w-1/2 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        >
            <FuturisticBot />
        </motion.div>
      </main>
    </div>
  );
};

export default HomePage;