
import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { KeyIcon } from '../icons/KeyIcon';

interface DeclareFraudProps {
  onComplete: (message: string) => void;
}

const DeclareFraud: React.FC<DeclareFraudProps> = ({ onComplete }) => {
  const [transactionInfo, setTransactionInfo] = useState('');
  const [description, setDescription] = useState('');
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    if (password !== 'password123') {
      setPasswordError('Mot de passe incorrect.');
      return;
    }
    onComplete(`Votre déclaration de fraude a été enregistrée et un dossier a été ouvert. Votre carte a été bloquée par mesure de sécurité. Un conseiller vous contactera dans les plus brefs délais pour faire le point avec vous.`);
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 pt-0 space-y-6">
       <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
        <p className="text-sm text-red-700 dark:text-red-300">
         Pour votre sécurité, la soumission de ce formulaire entraînera le blocage immédiat de votre carte.
        </p>
      </div>
      <Input
        label="Opération(s) frauduleuse(s)"
        type="text"
        value={transactionInfo}
        onChange={(e) => setTransactionInfo(e.target.value)}
        placeholder="Ex: Achat en ligne 25/07/2024"
        required
      />
      <div className="relative">
        <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1 ml-1">Décrivez ce qu'il s'est passé</label>
        <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full bg-slate-100 dark:bg-slate-700/50 border rounded-lg py-3 px-4 text-gray-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors border-slate-300 dark:border-slate-600 focus:border-blue-500"
            placeholder="Fournissez tous les détails que vous jugez utiles..."
            required
        ></textarea>
      </div>
      <Input
        label="Mot de passe"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••"
        required
        icon={<KeyIcon className="w-5 h-5 text-slate-400" />}
        error={passwordError}
      />
      <div className="pt-2">
        <Button type="submit">Bloquer la carte et Déclarer la fraude</Button>
      </div>
    </form>
  );
};

export default DeclareFraud;
