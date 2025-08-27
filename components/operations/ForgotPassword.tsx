
import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface ForgotPasswordProps {
  onComplete: (message: string) => void;
}

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onComplete }) => {
  const [identifier, setIdentifier] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(`Si un compte est associé à "${identifier}", un lien de réinitialisation de mot de passe a été envoyé.`);
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 pt-0 space-y-6">
      <Input
        label="E-mail ou numéro de téléphone"
        type="text"
        value={identifier}
        onChange={(e) => setIdentifier(e.target.value)}
        placeholder="votre.email@example.com"
        required
      />
      <div className="pt-2">
        <Button type="submit">Envoyer le lien</Button>
      </div>
    </form>
  );
};

export default ForgotPassword;
