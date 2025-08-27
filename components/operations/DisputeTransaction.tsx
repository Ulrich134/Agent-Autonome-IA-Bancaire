
import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { KeyIcon } from '../icons/KeyIcon';

interface DisputeTransactionProps {
  onComplete: (message: string) => void;
}

const DisputeTransaction: React.FC<DisputeTransactionProps> = ({ onComplete }) => {
  const [transactionInfo, setTransactionInfo] = useState('');
  const [reason, setReason] = useState('');
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);

    if (password !== 'password123') {
      setPasswordError('Mot de passe incorrect.');
      return;
    }

    onComplete(`Un dossier de litige a été ouvert pour l'opération : "${transactionInfo}". Vous serez notifié de l'avancement du traitement.`);
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 pt-0 space-y-6">
      <Input
        label="Date et montant de l'opération"
        type="text"
        value={transactionInfo}
        onChange={(e) => setTransactionInfo(e.target.value)}
        placeholder="Ex: 15/07/2024 - 5000 FCFA"
        required
      />
      <div className="relative">
        <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1 ml-1">Raison de la contestation</label>
        <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            className="w-full bg-slate-100 dark:bg-slate-700/50 border rounded-lg py-3 px-4 text-gray-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors border-slate-300 dark:border-slate-600 focus:border-blue-500"
            placeholder="Décrivez brièvement le problème..."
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
        <Button type="submit">Ouvrir le litige</Button>
      </div>
    </form>
  );
};

export default DisputeTransaction;
