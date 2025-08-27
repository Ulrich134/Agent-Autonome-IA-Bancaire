
import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { KeyIcon } from '../icons/KeyIcon';

interface ModifyLimitsProps {
  onComplete: (message: string) => void;
}

const ModifyLimits: React.FC<ModifyLimitsProps> = ({ onComplete }) => {
  const [paymentLimit, setPaymentLimit] = useState('1500000');
  const [withdrawalLimit, setWithdrawalLimit] = useState('200000');
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    if (password !== 'password123') {
      setPasswordError('Mot de passe incorrect.');
      return;
    }
    onComplete(`Votre demande de modification des plafonds a été soumise pour examen. Nouveau plafond de paiement : ${parseInt(paymentLimit).toLocaleString('fr-FR')} FCFA, Nouveau plafond de retrait : ${parseInt(withdrawalLimit).toLocaleString('fr-FR')} FCFA.`);
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 pt-0 space-y-6">
      <p className="text-sm text-slate-600 dark:text-slate-400 text-center -mt-4">
        Ajustez vos plafonds pour mieux correspondre à vos besoins. Les demandes sont soumises à validation.
      </p>
      <Input
        label="Plafond de paiement mensuel"
        type="number"
        value={paymentLimit}
        onChange={(e) => setPaymentLimit(e.target.value)}
        icon={<span className="text-slate-400 font-semibold">FCFA</span>}
        required
      />
      <Input
        label="Plafond de retrait hebdomadaire"
        type="number"
        value={withdrawalLimit}
        onChange={(e) => setWithdrawalLimit(e.target.value)}
        icon={<span className="text-slate-400 font-semibold">FCFA</span>}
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
      <div className="pt-2">
        <Button type="submit">Soumettre la Demande</Button>
      </div>
    </form>
  );
};

export default ModifyLimits;
