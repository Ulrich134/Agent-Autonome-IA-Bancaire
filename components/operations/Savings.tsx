
import React, { useState } from 'react';
import type { Account, OperationParameters } from '../../types';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { KeyIcon } from '../icons/KeyIcon';

interface SavingsProps {
  account: Account;
  parameters: OperationParameters | null;
  updateAccount: React.Dispatch<React.SetStateAction<Account | null>>;
  onComplete: (message: string) => void;
}

const Savings: React.FC<SavingsProps> = ({ account, parameters, updateAccount, onComplete }) => {
  const [amount, setAmount] = useState(parameters?.amount?.toString() || '');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setPasswordError(null);
    const saveAmount = parseFloat(amount);
    if (isNaN(saveAmount) || saveAmount <= 0) {
      setError('Veuillez entrer un montant valide.');
      return;
    }
    if (saveAmount > account.balance) {
      setError('Solde du compte courant insuffisant.');
      return;
    }
    if (password !== 'password123') {
        setPasswordError('Mot de passe incorrect.');
        return;
    }

    updateAccount(prev => prev ? { 
      ...prev, 
      balance: prev.balance - saveAmount,
      savings: prev.savings + saveAmount
    } : null);

    const newSavingsBalance = account.savings + saveAmount;
    const transactionId = `SAV-${Date.now()}`;
    onComplete(`Virement de ${saveAmount.toLocaleString('fr-FR')} FCFA vers votre épargne effectué avec succès.\n\nID de transaction: ${transactionId}\nNouveau solde épargne: ${newSavingsBalance.toLocaleString('fr-FR')} FCFA.`);
  };

  return (
    <form onSubmit={handleSave} className="p-8 pt-0 space-y-6">
      <p className="text-slate-400 text-center -mt-4 mb-4">Solde épargne : {account.savings.toLocaleString('fr-FR')} FCFA</p>
      <Input
        label="Montant à épargner"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="0"
        required
        icon={<span className="text-slate-400 font-semibold">FCFA</span>}
        error={error}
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
        <Button type="submit">Confirmer le virement</Button>
      </div>
    </form>
  );
};

export default Savings;
