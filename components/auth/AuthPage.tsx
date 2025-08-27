
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Account } from '../../types';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { SparklesIcon } from '../icons/SparklesIcon';
import { AtSymbolIcon } from '../icons/AtSymbolIcon';
import { KeyIcon } from '../icons/KeyIcon';
import { UserIcon } from '../icons/UserIcon';


interface AuthPageProps {
  onLoginSuccess: (account: Account) => void;
}

const formVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

const LoginForm: React.FC<AuthPageProps> = ({ onLoginSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulation d'une connexion réussie
        const loggedInAccount: Account = {
            holderName: 'Jean Dupont',
            accountNumber: 'FR76 3000 6000 1100 0200 4880 011',
            balance: 1540500,
            savings: 5250000,
            email: email,
        };
        onLoginSuccess(loggedInAccount);
    };
    
    const motionProps: any = {
      variants: formVariants,
      initial: "initial",
      animate: "animate",
      exit: "exit",
      onSubmit: handleSubmit,
      className: "space-y-6",
    };

    return (
        <motion.form {...motionProps}>
            <Input 
                label="Adresse e-mail" 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="jean.dupont@email.com" 
                required
                icon={<AtSymbolIcon className="w-5 h-5 text-slate-500 dark:text-slate-400"/>}
            />
            <Input 
                label="Mot de passe" 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••" 
                required 
                icon={<KeyIcon className="w-5 h-5 text-slate-500 dark:text-slate-400"/>}
            />
            <div className="pt-2">
                <Button type="submit">Se Connecter</Button>
            </div>
        </motion.form>
    );
};

const RegisterForm: React.FC<AuthPageProps> = ({ onLoginSuccess }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulation d'une inscription réussie avec un nouveau compte
        const newAccount: Account = {
            holderName: name,
            accountNumber: 'FR76 ' + Math.random().toString().slice(2, 25),
            balance: 50000, // Solde de bienvenue
            savings: 0,
            email: email,
        };
        onLoginSuccess(newAccount);
    };

    const motionProps: any = {
      variants: formVariants,
      initial: "initial",
      animate: "animate",
      exit: "exit",
      onSubmit: handleSubmit,
      className: "space-y-6"
    };

    return (
        <motion.form {...motionProps}>
            <Input 
                label="Nom complet" 
                type="text" 
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Ex: Marie Martin" 
                required
                icon={<UserIcon className="w-5 h-5 text-slate-500 dark:text-slate-400"/>}
            />
            <Input 
                label="Adresse e-mail" 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="marie.martin@email.com" 
                required 
                icon={<AtSymbolIcon className="w-5 h-5 text-slate-500 dark:text-slate-400"/>}
            />
            <Input 
                label="Mot de passe" 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••" 
                required 
                icon={<KeyIcon className="w-5 h-5 text-slate-500 dark:text-slate-400"/>}
            />
            <div className="pt-2">
                <Button type="submit">Créer un compte</Button>
            </div>
        </motion.form>
    );
};


const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  
  const containerProps: any = {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white overflow-hidden p-4 transition-colors duration-300">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-slate-100 to-blue-100/40 dark:from-gray-900 dark:via-slate-900 dark:to-blue-900/40 z-0"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-blue-400/10 dark:bg-blue-600/10 rounded-full blur-[200px] animate-[pulse_10s_ease-in-out_infinite]"></div>

      <motion.div 
        {...containerProps}
        className="relative z-10 w-full max-w-md"
      >
        <div className="text-center mb-8">
            <SparklesIcon className="w-16 h-16 text-blue-500 dark:text-blue-400 mx-auto mb-4" />
            <h1 className="text-4xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-300 dark:to-cyan-400">
                Assistant Bancaire IA
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2">Connectez-vous pour accéder à votre assistant personnel.</p>
        </div>

        <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-gray-200 dark:border-white/10 rounded-2xl shadow-xl dark:shadow-2xl p-2">
            <div className="flex items-center justify-around p-1 rounded-full bg-slate-200/50 dark:bg-slate-900/50">
                <button onClick={() => setIsLogin(true)} className="relative w-1/2 py-2 text-sm font-semibold rounded-full z-10 transition-colors">
                    <span className={isLogin ? 'text-white' : 'text-slate-600 dark:text-slate-400'}>Connexion</span>
                    {isLogin && <motion.div {...{layoutId: "auth-tab"} as any} className="absolute inset-0 bg-blue-600/80 rounded-full -z-10" />}
                </button>
                 <button onClick={() => setIsLogin(false)} className="relative w-1/2 py-2 text-sm font-semibold rounded-full z-10 transition-colors">
                    <span className={!isLogin ? 'text-white' : 'text-slate-600 dark:text-slate-400'}>Inscription</span>
                    {!isLogin && <motion.div {...{layoutId: "auth-tab"} as any} className="absolute inset-0 bg-blue-600/80 rounded-full -z-10" />}
                </button>
            </div>
            
            <div className="p-6 min-h-[350px]">
                <AnimatePresence mode="wait">
                    {isLogin ? <LoginForm key="login" onLoginSuccess={onLoginSuccess} /> : <RegisterForm key="register" onLoginSuccess={onLoginSuccess} />}
                </AnimatePresence>
            </div>
        </div>

      </motion.div>
    </div>
  );
};

export default AuthPage;
