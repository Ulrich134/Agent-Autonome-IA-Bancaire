
import React, { useState } from 'react';
import type { Account, OperationParameters } from '../../types';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { KeyIcon } from '../icons/KeyIcon';

interface RechargeProps {
  account: Account;
  parameters: OperationParameters | null;
  updateAccount: React.Dispatch<React.SetStateAction<Account | null>>;
  onComplete: (message: string) => void;
}

const Recharge: React.FC<RechargeProps> = ({ account, parameters, updateAccount, onComplete }) => {
  const [amount, setAmount] = useState(parameters?.amount?.toString() || '');
  const [recipient, setRecipient] = useState(parameters?.recipient || '');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);


  const handleRecharge = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setPasswordError(null);
    const rechargeAmount = parseFloat(amount);
    
    if (isNaN(rechargeAmount) || rechargeAmount <= 0) {
      setError('Veuillez entrer un montant de recharge valide.');
      return;
    }
    if (rechargeAmount > account.balance) {
      setError('Solde insuffisant pour effectuer cette recharge.');
      return;
    }
    if (!recipient) {
      setError("Veuillez renseigner le bénéficiaire.");
      return;
    }
    if (password !== 'password123') {
        setPasswordError('Mot de passe incorrect.');
        return;
    }

    updateAccount(prev => prev ? { ...prev, balance: prev.balance - rechargeAmount } : null);
    const newBalance = account.balance - rechargeAmount;
    const transactionId = `REC-${Date.now()}`;
    onComplete(`Recharge de ${rechargeAmount.toLocaleString('fr-FR')} FCFA vers '${recipient}' effectuée avec succès.\n\nID de transaction: ${transactionId}\nNouveau solde: ${newBalance.toLocaleString('fr-FR')} FCFA.`);
  };

  return (
    <form onSubmit={handleRecharge} className="p-8 pt-0 space-y-6">
      <Input
        label="Bénéficiaire (tél, compte, etc.)"
        type="text"
        value={recipient}
        onChange={(e) => setRecipient(e.target.value)}
        placeholder="Ex: 0612345678"
        required
        error={!recipient && error ? error : null}
      />
      <Input
        label="Montant de la recharge"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="0"
        required
        icon={<span className="text-slate-400 font-semibold">FCFA</span>}
        error={recipient && error ? error : null}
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
        <Button type="submit">Confirmer la Recharge</Button>
      </div>
    </form>
  );
};

export default Recharge;
