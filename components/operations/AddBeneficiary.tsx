
import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { KeyIcon } from '../icons/KeyIcon';

interface AddBeneficiaryProps {
  onComplete: (message: string) => void;
}

const AddBeneficiary: React.FC<AddBeneficiaryProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [iban, setIban] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setPasswordError('');
    if (!name.trim() || !iban.trim()) {
        setError('Veuillez remplir tous les champs.');
        return;
    }
    if (password !== 'password123') {
        setPasswordError('Mot de passe incorrect.');
        return;
    }
    onComplete(`Le bénéficiaire "${name}" a été ajouté avec succès.`);
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 pt-0 space-y-6">
      <Input
        label="Nom complet du bénéficiaire"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Ex: Entreprise SARL"
        required
        error={error && !name.trim() ? 'Le nom est requis' : null}
      />
      <Input
        label="IBAN ou numéro de compte"
        type="text"
        value={iban}
        onChange={(e) => setIban(e.target.value)}
        placeholder="FR76..."
        required
        error={error && !iban.trim() ? 'L\'IBAN est requis' : null}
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
        <Button type="submit">Ajouter le bénéficiaire</Button>
      </div>
    </form>
  );
};

export default AddBeneficiary;
