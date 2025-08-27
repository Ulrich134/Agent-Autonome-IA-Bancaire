
import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Message, Account, OperationType, OperationParameters } from './types';
import { OperationType as OpEnum } from './types';
import { analyzeQuery } from './services/geminiService';
import ChatInterface from './components/ChatInterface';
import OperationModal from './components/OperationModal';
import { SparklesIcon } from './components/icons/SparklesIcon';
import AuthPage from './components/auth/AuthPage';
import HomePage from './components/home/HomePage';
import { SunIcon } from './components/icons/SunIcon';
import { MoonIcon } from './components/icons/MoonIcon';
import { LogoutIcon } from './components/icons/LogoutIcon';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentOperation, setCurrentOperation] = useState<OperationType>(OpEnum.NONE);
  const [operationParameters, setOperationParameters] = useState<OperationParameters | null>(null);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  const [account, setAccount] = useState<Account | null>(null);
  const [showHomepage, setShowHomepage] = useState(true);
  
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  const handleLoginSuccess = useCallback((authenticatedAccount: Account) => {
    setAccount(authenticatedAccount);
    setMessages([
      { id: 'initial-1', sender: 'ai', text: `Bonjour ${authenticatedAccount.holderName} ! Je suis votre assistant bancaire intelligent. Comment puis-je vous aider aujourd'hui ? (ex: "Je veux déposer 50000 FCFA", "Consulter mon solde", etc.)` }
    ]);
  }, []);
  
  const handleLogout = () => {
    setAccount(null);
    setMessages([]);
    setCurrentOperation(OpEnum.NONE);
    setShowHomepage(true);
  };

  const handleSendMessage = useCallback(async (text: string) => {
    if (!text.trim() || !account) return;

    const userMessage: Message = { id: `user-${Date.now()}`, sender: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const { operation, parameters, conversationalResponse } = await analyzeQuery(text, account);

      const aiResponseMessage: Message = { id: `ai-${Date.now()}`, sender: 'ai', text: conversationalResponse };
      setMessages(prev => [...prev, aiResponseMessage]);
      
      const nonModalOperations = [
        OpEnum.GREETING,
        OpEnum.UNKNOWN,
        OpEnum.NONE,
        OpEnum.INFORMATIONAL_QUERY
      ];

      if (!nonModalOperations.includes(operation)) {
        setOperationParameters(parameters);
        setTimeout(() => {
            setCurrentOperation(operation);
        }, 500); // Slight delay for a smoother UX
      }

    } catch (error) {
      console.error("Erreur de l'API Gemini:", error);
      const errorMessage: Message = { id: `err-${Date.now()}`, sender: 'ai', text: "Désolé, une erreur s'est produite. Veuillez réessayer plus tard." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [account]);

  const handleOperationComplete = (message: string) => {
    setCurrentOperation(OpEnum.NONE);
    setOperationParameters(null);
    const successMessage: Message = { id: `comp-${Date.now()}`, sender: 'ai', text: message };
    setMessages(prev => [...prev, successMessage]);
  };

  const handleCloseModal = () => {
    setCurrentOperation(OpEnum.NONE);
    setOperationParameters(null);
  };

  const livingIconVariants = {
    idle: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    },
    loading: {
      scale: [1, 1.1, 1],
      transition: {
        duration: 0.8,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  };

  const livingIconProps: any = {
    variants: livingIconVariants,
    animate: isLoading ? 'loading' : 'idle'
  };
  
  if (showHomepage && !account) {
    return <HomePage onStart={() => setShowHomepage(false)} />;
  }

  if (!account) {
    return <AuthPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="relative flex flex-col h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-slate-100 to-blue-100/40 dark:from-gray-900 dark:via-slate-900 dark:to-blue-900/40 z-0"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-blue-400/10 dark:bg-blue-600/10 rounded-full blur-[200px] animate-[pulse_10s_ease-in-out_infinite]"></div>
      
      <header className="flex items-center justify-between p-4 border-b border-black/10 dark:border-white/10 z-10 flex-shrink-0">
        <div className="flex items-center">
            <motion.div {...livingIconProps}>
              <SparklesIcon className="w-8 h-8 text-blue-500 dark:text-blue-400 mr-3" />
            </motion.div>
            <h1 className="text-2xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-300 dark:to-cyan-400">
              Aura Bank
            </h1>
        </div>
        <div className="flex items-center space-x-2">
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
              aria-label="Changer le thème"
            >
                {theme === 'dark' ? <SunIcon className="w-6 h-6 text-yellow-400" /> : <MoonIcon className="w-6 h-6 text-slate-700" />}
            </button>
            <button 
              onClick={handleLogout} 
              className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
              aria-label="Se déconnecter"
            >
                <LogoutIcon className="w-6 h-6 text-red-500 dark:text-red-400" />
            </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col z-10 overflow-hidden">
        <ChatInterface messages={messages} onSendMessage={handleSendMessage} isLoading={isLoading} />
      </main>

      <AnimatePresence>
        {currentOperation !== OpEnum.NONE && account && (
          <OperationModal 
            operation={currentOperation}
            account={account}
            parameters={operationParameters}
            updateAccount={setAccount}
            onClose={handleCloseModal}
            onComplete={handleOperationComplete}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
