
import React, { useState } from 'react';
import Button from '../ui/Button';
import { motion } from 'framer-motion';
import Input from '../ui/Input';
import { KeyIcon } from '../icons/KeyIcon';

interface OrderCardProps {
  onComplete: (message: string) => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ onComplete }) => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!selectedCard) {
      setError("Veuillez sélectionner un type de carte.");
      return;
    }

    if (password !== 'password123') {
      setError("Mot de passe incorrect.");
      return;
    }
    
    onComplete(`Votre commande pour une carte ${selectedCard} a été enregistrée. Elle vous sera livrée sous 7 jours ouvrés.`);
  };

  const motionProps: any = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } },
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 pt-0 space-y-6">
      <motion.div 
        {...motionProps}
        className="space-y-4">
        <div 
          onClick={() => setSelectedCard('Classique')}
          className={`bg-slate-100 dark:bg-slate-700/50 p-4 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer transition-colors border ${selectedCard === 'Classique' ? 'border-blue-500 ring-2 ring-blue-500' : 'border-transparent'}`}>
          <h3 className="font-bold text-gray-900 dark:text-white">Carte Classique</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">Idéale pour vos opérations du quotidien.</p>
        </div>
        <div
          onClick={() => setSelectedCard('Premium')}
          className={`bg-slate-100 dark:bg-slate-700/50 p-4 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer transition-colors border ${selectedCard === 'Premium' ? 'border-amber-500 ring-2 ring-amber-500' : 'border-transparent'}`}>
          <h3 className="font-bold text-amber-600 dark:text-amber-300">Carte Premium</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">Plafonds élevés et assurances incluses.</p>
        </div>
      </motion.div>
      
      <Input
        label="Mot de passe pour confirmer"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        placeholder="••••••••"
        required
        icon={<KeyIcon className="w-5 h-5 text-slate-400" />}
        error={error}
      />
      
      <Button type="submit" disabled={!selectedCard}>Commander la carte sélectionnée</Button>
      <Button type="button" onClick={() => onComplete("Commande de carte annulée.")} variant="secondary">Annuler</Button>
    </form>
  );
};

export default OrderCard;
