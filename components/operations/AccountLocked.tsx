
import React from 'react';
import Button from '../ui/Button';

interface AccountLockedProps {
  onComplete: (message: string) => void;
}

const AccountLocked: React.FC<AccountLockedProps> = ({ onComplete }) => {
  const handleContact = () => {
    onComplete("Une demande a été envoyée à notre service client. Un conseiller vous contactera sous peu pour vous aider à débloquer votre compte.");
  };

  return (
    <div className="p-8 pt-0 space-y-6 text-center">
      <p className="text-slate-600 dark:text-slate-300">Pour des raisons de sécurité, le déblocage de votre compte nécessite une vérification par un de nos conseillers.</p>
      <div className="pt-2">
        <Button onClick={handleContact}>Contacter le support</Button>
      </div>
    </div>
  );
};

export default AccountLocked;