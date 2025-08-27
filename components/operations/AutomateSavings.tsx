
import React, { useState } from 'react';
import type { OperationParameters } from '../../types';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { KeyIcon } from '../icons/KeyIcon';

interface AutomateSavingsProps {
  parameters: OperationParameters | null;
  onComplete: (message: string) => void;
}

const AutomateSavings: React.FC<AutomateSavingsProps> = ({ parameters, onComplete }) => {
  const [percentage, setPercentage] = useState(parameters?.percentage?.toString() || '10');
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const handleAutomate = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);

    if (password !== 'password123') {
        setPasswordError('Mot de passe incorrect.');
        return;
    }
    onComplete(`Épargne automatique activée. ${percentage}% de chaque dépôt entrant sera automatiquement transféré sur votre compte épargne.`);
  };

  return (
    <form onSubmit={handleAutomate} className="p-8 pt-0 space-y-6">
      <p className="text-slate-600 dark:text-slate-300 text-center -mt-4 mb-4">
        Configurez un pourcentage de chaque dépôt à transférer automatiquement vers votre compte épargne.
      </p>
      <Input
        label="Pourcentage à épargner sur chaque dépôt"
        type="number"
        value={percentage}
        onChange={(e) => setPercentage(e.target.value)}
        placeholder="10"
        required
        min="1"
        max="100"
        icon={<span className="text-slate-400 font-semibold">%</span>}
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
      <div className="pt-2">
        <Button type="submit">Activer la règle</Button>
      </div>
    </form>
  );
};

export default AutomateSavings;
