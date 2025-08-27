
import React, { useState } from 'react';
import Button from '../ui/Button';
import { CreditCardIcon } from '../icons/CreditCardIcon';
import Input from '../ui/Input';
import { KeyIcon } from '../icons/KeyIcon';

interface RenewCardProps {
  onComplete: (message: string) => void;
}

const RenewCard: React.FC<RenewCardProps> = ({ onComplete }) => {
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const handleRenew = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    if (password !== 'password123') {
      setPasswordError('Mot de passe incorrect.');
      return;
    }
    onComplete("Votre demande de renouvellement de carte a été enregistrée. Votre nouvelle carte sera envoyée à votre adresse enregistrée d'ici 7 à 10 jours ouvrés.");
  };

  return (
    <form onSubmit={handleRenew} className="p-8 pt-0 space-y-6">
        <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 text-center">
            <CreditCardIcon className="w-8 h-8 mx-auto text-blue-600 dark:text-blue-400" />
            <p className="font-semibold text-gray-800 dark:text-white mt-2">Carte Visa Classic</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Expire le 12/25</p>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400 text-center">
            Confirmez-vous le renouvellement de votre carte ? Des frais de renouvellement de 5000 FCFA peuvent s'appliquer.
        </p>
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
        <Button type="submit">
          Confirmer le Renouvellement
        </Button>
      </div>
    </form>
  );
};

export default RenewCard;
