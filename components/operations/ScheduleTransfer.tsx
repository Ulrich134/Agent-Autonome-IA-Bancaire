
import React, { useState } from 'react';
import type { OperationParameters } from '../../types';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { KeyIcon } from '../icons/KeyIcon';

interface ScheduleTransferProps {
  parameters: OperationParameters | null;
  onComplete: (message: string) => void;
}

const ScheduleTransfer: React.FC<ScheduleTransferProps> = ({ parameters, onComplete }) => {
  const [amount, setAmount] = useState(parameters?.amount?.toString() || '');
  const [recipient, setRecipient] = useState(parameters?.recipient || '');
  const [schedule, setSchedule] = useState(parameters?.details || '');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setPasswordError('');
    if (!amount || !recipient || !schedule) {
        setError('Veuillez remplir tous les champs.');
        return;
    }
     if (password !== 'password123') {
        setPasswordError('Mot de passe incorrect.');
        return;
    }
    onComplete(`Virement automatique programmé pour ${recipient} d'un montant de ${amount} FCFA avec la récurrence "${schedule}".`);
  };

  return (
    <form onSubmit={handleSchedule} className="p-8 pt-0 space-y-6">
      <Input
        label="Bénéficiaire"
        type="text"
        value={recipient}
        onChange={(e) => setRecipient(e.target.value)}
        placeholder="Ex: Compte Épargne"
        required
      />
      <Input
        label="Montant du virement"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="0"
        required
        icon={<span className="text-slate-400 font-semibold">FCFA</span>}
      />
       <Input
        label="Quand ?"
        type="text"
        value={schedule}
        onChange={(e) => setSchedule(e.target.value)}
        placeholder="Ex: Chaque 10 du mois"
        required
      />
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
      {error && <p className="text-red-500 dark:text-red-400 text-xs mt-1 ml-1">{error}</p>}
      <div className="pt-2">
        <Button type="submit">Planifier le virement</Button>
      </div>
    </form>
  );
};

export default ScheduleTransfer;
