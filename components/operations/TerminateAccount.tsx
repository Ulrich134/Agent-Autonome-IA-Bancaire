
import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { KeyIcon } from '../icons/KeyIcon';

interface TerminateAccountProps {
  onComplete: (message: string) => void;
}

const TerminateAccount: React.FC<TerminateAccountProps> = ({ onComplete }) => {
  const [confirmed, setConfirmed] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const handleTerminate = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    if (!confirmed) return;

    if (password !== 'password123') {
      setPasswordError('Mot de passe incorrect.');
      return;
    }

    onComplete("Votre demande de résiliation a été prise en compte. Un conseiller examinera votre demande et vous contactera pour finaliser la procédure.");
  };

  return (
    <form onSubmit={handleTerminate} className="p-8 pt-0 space-y-6">
      <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
        <h3 className="font-bold text-red-600 dark:text-red-400">Attention</h3>
        <p className="text-sm text-red-700 dark:text-red-300 mt-1">
          La résiliation de votre compte est une action définitive. Toutes vos données, cartes et services associés seront définitivement supprimés.
        </p>
      </div>
      <div className="flex items-center space-x-3">
        <input
          type="checkbox"
          id="confirm-termination"
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
          className="h-5 w-5 rounded border-gray-300 text-red-600 focus:ring-red-500 bg-slate-200 dark:bg-slate-700 dark:border-slate-600"
        />
        <label htmlFor="confirm-termination" className="text-sm text-slate-600 dark:text-slate-300">
          Je comprends que cette action est irréversible.
        </label>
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
        <Button type="submit" disabled={!confirmed}>
          Confirmer la Résiliation
        </Button>
      </div>
    </form>
  );
};

export default TerminateAccount;
