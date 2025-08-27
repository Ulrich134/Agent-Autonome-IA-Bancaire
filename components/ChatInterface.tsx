
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Message } from '../types';
import { UserIcon } from './icons/UserIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { PaperAirplaneIcon } from './icons/PaperAirplaneIcon';
import { MicrophoneIcon } from './icons/MicrophoneIcon';

// Type definitions for the Speech Recognition API to solve TypeScript errors.
// These interfaces are based on the W3C Web Speech API specification.
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  lang: string;
  interimResults: boolean;
  start(): void;
  stop(): void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
}

interface SpeechRecognitionEvent extends Event {
  readonly results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  readonly length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  readonly length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  readonly transcript: string;
}

interface SpeechRecognitionErrorEvent extends Event {
  readonly error: string;
}

// Extend the global Window interface to include the SpeechRecognition constructors.
declare global {
  interface Window {
    SpeechRecognition: { new(): SpeechRecognition };
    webkitSpeechRecognition: { new(): SpeechRecognition };
  }
}


interface ChatInterfaceProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'fr-FR';
      recognition.interimResults = false;

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[event.results.length - 1][0].transcript.trim();
        setInput(transcript);
        setIsListening(false);
         setTimeout(() => {
           onSendMessage(transcript);
           setInput('');
        }, 300);
      };

      recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        if (event.error !== 'no-speech') {
            console.error('Speech recognition error', event.error);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, [onSendMessage]);


  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };
  
  const handleVoiceClick = () => {
    if (isLoading || !recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };


  const messageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto w-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <AnimatePresence>
          {messages.map((msg, index) => {
            const motionProps: any = {
              key: msg.id,
              className: `flex items-start gap-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`,
              variants: messageVariants,
              initial: "hidden",
              animate: "visible",
              custom: index,
              layout: true,
            };
            return (
              <motion.div {...motionProps}>
                {msg.sender === 'ai' && (
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <SparklesIcon className="w-6 h-6 text-blue-500 dark:text-blue-400" />
                  </div>
                )}
                <div
                  className={`max-w-md md:max-w-lg p-4 rounded-2xl shadow-lg text-white ${
                    msg.sender === 'user'
                      ? 'bg-blue-600/90 dark:bg-blue-600/80 rounded-br-none'
                      : 'bg-slate-200 text-gray-800 dark:bg-slate-700/60 dark:text-white rounded-bl-none'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
                {msg.sender === 'user' && (
                  <div className="w-10 h-10 rounded-full bg-slate-600/30 flex items-center justify-center flex-shrink-0">
                    <UserIcon className="w-6 h-6 text-slate-300" />
                  </div>
                )}
              </motion.div>
            )
          })}
          {isLoading && (() => {
            const loadingProps: any = {
              className: "flex items-start gap-4 justify-start",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              exit: { opacity: 0 }
            };
            return (
              <motion.div {...loadingProps}>
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <SparklesIcon className="w-6 h-6 text-blue-500 dark:text-blue-400" />
                </div>
                <div className="max-w-md p-4 rounded-2xl shadow-lg bg-slate-200 dark:bg-slate-700/60 rounded-bl-none flex items-center space-x-2">
                  <span className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full animate-pulse [animation-delay:0s]"></span>
                  <span className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full animate-pulse [animation-delay:0.2s]"></span>
                  <span className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full animate-pulse [animation-delay:0.4s]"></span>
                </div>
              </motion.div>
            )
          })()}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 pt-2">
        <div className="flex items-center bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm border border-black/10 dark:border-white/10 rounded-full p-2 shadow-lg dark:shadow-2xl">
            <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Écrivez votre message ici..."
            className="flex-1 bg-transparent px-4 py-2 text-gray-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none"
            disabled={isLoading}
            />
             {recognitionRef.current && (
                 <button 
                    onClick={handleVoiceClick} 
                    disabled={isLoading}
                    className={`relative p-2 rounded-full transition-colors ${isListening ? 'bg-red-500/20 text-red-500' : 'hover:bg-black/10 dark:hover:bg-white/10'}`}
                    aria-label={isListening ? 'Arrêter l\'enregistrement' : 'Démarrer l\'enregistrement vocal'}
                >
                    <MicrophoneIcon className="w-6 h-6" />
                    {isListening && <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-800"></span>}
                </button>
             )}
            <motion.button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              {...{
                whileHover:{ scale: 1.1 },
                whileTap:{ scale: 0.95 }
              } as any}
              className="ml-2 p-3 rounded-full bg-blue-600 text-white disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed focus:outline-none transition-colors duration-300"
            >
              <PaperAirplaneIcon className="w-6 h-6" />
            </motion.button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
