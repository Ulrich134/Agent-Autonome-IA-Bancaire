
import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { KeyIcon } from '../icons/KeyIcon';

interface RequestStatementProps {
  onComplete: (message: string) => void;
}

const RequestStatement: React.FC<RequestStatementProps> = ({ onComplete }) => {
  const [month, setMonth] = useState('juin'); // from the prompt "relevé de compte de juin"
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    if (password !== 'password123') {
      setPasswordError('Mot de passe incorrect.');
      return;
    }
    onComplete(`Votre relevé de compte pour le mois de ${month} est en cours de génération. Vous recevrez un e-mail avec le document en pièce jointe.`);
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 pt-0 space-y-6">
       <Input
        label="Mois du relevé"
        type="text"
        value={month}
        onChange={(e) => setMonth(e.target.value)}
        placeholder="Ex: Juin"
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
        <Button type="submit">Générer le relevé</Button>
      </div>
    </form>
  );
};

export default RequestStatement;
