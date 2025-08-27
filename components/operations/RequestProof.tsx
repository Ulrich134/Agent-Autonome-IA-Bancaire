
import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { KeyIcon } from '../icons/KeyIcon';

interface RequestProofProps {
  onComplete: (message: string) => void;
}

const RequestProof: React.FC<RequestProofProps> = ({ onComplete }) => {
  const [transactionId, setTransactionId] = useState('');
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    if (password !== 'password123') {
      setPasswordError('Mot de passe incorrect.');
      return;
    }
    onComplete(`Recherche du justificatif pour la transaction ${transactionId}... Si trouvée, il sera envoyé à votre adresse e-mail.`);
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 pt-0 space-y-6">
      <Input
        label="ID, date, ou montant de la transaction"
        type="text"
        value={transactionId}
        onChange={(e) => setTransactionId(e.target.value)}
        placeholder="Ex: REC-167..."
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
        <Button type="submit">Rechercher le justificatif</Button>
      </div>
    </form>
  );
};

export default RequestProof;
