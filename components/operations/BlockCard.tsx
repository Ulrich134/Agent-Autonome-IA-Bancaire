
import React, { useState } from 'react';
import Button from '../ui/Button';
import { ShieldExclamationIcon } from '../icons/ShieldExclamationIcon';
import Input from '../ui/Input';
import { KeyIcon } from '../icons/KeyIcon';

interface BlockCardProps {
  onComplete: (message: string) => void;
}

const BlockCard: React.FC<BlockCardProps> = ({ onComplete }) => {
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [action, setAction] = useState<'suspend' | 'block' | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    if (!action) return;

    if (password !== 'password123') {
      setPasswordError('Mot de passe incorrect.');
      return;
    }
    if (action === 'suspend') {
      onComplete("Votre carte a été suspendue temporairement. Vous pourrez la réactiver à tout moment depuis votre espace client.");
    } else if (action === 'block') {
      onComplete("Votre carte a été bloquée définitivement. Une nouvelle carte vous sera envoyée. Cette action est irréversible.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 pt-0 space-y-6">
      <p className="text-slate-600 dark:text-slate-300 text-center">Choisissez l'action à effectuer. La suspension est temporaire, le blocage est définitif.</p>
      
      <Input
        label="Mot de passe pour confirmer"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••"
        required
        icon={<KeyIcon className="w-5 h-5 text-slate-400" />}
        error={passwordError}
      />

      <div className="space-y-4 pt-2">
        <Button type="submit" onClick={() => setAction('suspend')} variant="secondary">
          <div className="flex items-center justify-center space-x-2">
            <span>Suspendre Temporairement</span>
          </div>
        </Button>
        <Button type="submit" onClick={() => setAction('block')} variant="primary">
           <div className="flex items-center justify-center space-x-2">
            <ShieldExclamationIcon className="w-5 h-5"/>
            <span>Bloquer Définitivement</span>
          </div>
        </Button>
      </div>
    </form>
  );
};

export default BlockCard;
