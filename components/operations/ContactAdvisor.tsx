
import React from 'react';
import Button from '../ui/Button';
import { PhoneIcon } from '../icons/PhoneIcon';

interface ContactAdvisorProps {
  onComplete: (message: string) => void;
}

const ContactAdvisor: React.FC<ContactAdvisorProps> = ({ onComplete }) => {
  return (
    <div className="p-8 pt-0 space-y-6">
       <p className="text-slate-600 dark:text-slate-300 text-center">Comment souhaitez-vous contacter un conseiller ?</p>
      <div className="space-y-4 pt-2">
        <Button onClick={() => onComplete("Mise en relation téléphonique en cours... Un conseiller va vous appeler d'ici quelques instants.")}>
           <div className="flex items-center justify-center space-x-2">
            <PhoneIcon className="w-5 h-5"/>
            <span>Demander un appel</span>
          </div>
        </Button>
        <Button onClick={() => onComplete("L'interface de prise de rendez-vous en ligne est en cours de développement.")} variant="secondary">
          Prendre un RDV en ligne
        </Button>
      </div>
    </div>
  );
};

export default ContactAdvisor;