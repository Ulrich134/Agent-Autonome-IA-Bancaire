
import React, { useState } from 'react';
import type { Account, OperationParameters } from '../../types';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { KeyIcon } from '../icons/KeyIcon';

interface DepositProps {
  account: Account;
  parameters: OperationParameters | null;
  updateAccount: React.Dispatch<React.SetStateAction<Account | null>>;
  onComplete: (message: string) => void;
}

const Deposit: React.FC<DepositProps> = ({ account, parameters, updateAccount, onComplete }) => {
  const [amount, setAmount] = useState(parameters?.amount?.toString() || '');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setPasswordError(null);

    const depositAmount = parseFloat(amount);
    if (isNaN(depositAmount) || depositAmount <= 0) {
      setError('Veuillez entrer un montant valide.');
      return;
    }

    if (password !== 'password123') {
        setPasswordError('Mot de passe incorrect.');
        return;
    }

    updateAccount(prev => prev ? { ...prev, balance: prev.balance + depositAmount } : null);
    const newBalance = account.balance + depositAmount;
    const transactionId = `DEP-${Date.now()}`;
    onComplete(`Dépôt de ${depositAmount.toLocaleString('fr-FR')} FCFA effectué avec succès.\n\nID de transaction: ${transactionId}\nNouveau solde: ${newBalance.toLocaleString('fr-FR')} FCFA.`);
  };

  return (
    <form onSubmit={handleDeposit} className="p-8 pt-0 space-y-6">
      <Input
        label="Montant à déposer"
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
        <Button type="submit">Confirmer le Dépôt</Button>
      </div>
    </form>
  );
};

export default Deposit;
