import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface CreateAccountProps {
  onComplete: (message: string) => void;
}

const CreateAccount: React.FC<CreateAccountProps> = ({ onComplete }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would trigger a backend process.
    onComplete(`Votre demande de création de compte pour ${fullName} a bien été prise en compte. Vous recevrez les instructions par e-mail à l'adresse ${email}.`);
  };

  return (
    <form onSubmit={handleCreate} className="p-8 pt-0 space-y-6">
      <Input
        label="Nom complet"
        type="text"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        placeholder="Ex: Marie Martin"
        required
      />
      <Input
        label="Adresse e-mail"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="marie.martin@email.com"
        required
      />
      <div className="pt-2">
        <Button type="submit">Soumettre la Demande</Button>
      </div>
    </form>
  );
};

export default CreateAccount;