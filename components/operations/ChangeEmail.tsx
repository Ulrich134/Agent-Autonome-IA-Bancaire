
import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface ChangeEmailProps {
  onComplete: (message: string) => void;
}

const ChangeEmail: React.FC<ChangeEmailProps> = ({ onComplete }) => {
  const [newEmail, setNewEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail || !/\S+@\S+\.\S+/.test(newEmail)) {
        setError("Veuillez entrer une adresse e-mail valide.");
        return;
    }
    setError(null);
    onComplete(`Un e-mail de confirmation a été envoyé à ${newEmail}. Veuillez suivre les instructions pour valider votre nouvelle adresse.`);
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 pt-0 space-y-6">
      <Input
        label="Nouvelle adresse e-mail"
        type="email"
        value={newEmail}
        onChange={(e) => setNewEmail(e.target.value)}
        placeholder="nouveau.email@example.com"
        required
        error={error}
      />
      <div className="pt-2">
        <Button type="submit">Confirmer le changement</Button>
      </div>
    </form>
  );
};

export default ChangeEmail;
