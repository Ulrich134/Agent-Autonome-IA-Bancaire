
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { OperationType, Account, OperationParameters } from '../types';
import { OperationType as OpEnum } from '../types';
import AnimatedOperationIcon from './ui/AnimatedOperationIcon';

// Operation Components
import Deposit from './operations/Deposit';
import Withdrawal from './operations/Withdrawal';
import Consultation from './operations/Consultation';
import Recharge from './operations/Recharge';
import Savings from './operations/Savings';
import CreateAccount from './operations/CreateAccount';
import ChangeEmail from './operations/ChangeEmail';
import ForgotPassword from './operations/ForgotPassword';
import AccountLocked from './operations/AccountLocked';
import ExpenseSummary from './operations/ExpenseSummary';
import BlockCard from './operations/BlockCard';
import OrderCard from './operations/OrderCard';
import ContactAdvisor from './operations/ContactAdvisor';
import RequestStatement from './operations/RequestStatement';
import RequestProof from './operations/RequestProof';
import DisputeTransaction from './operations/DisputeTransaction';
import TransactionHistory from './operations/TransactionHistory';
import ScheduleTransfer from './operations/ScheduleTransfer';
import AutomateSavings from './operations/AutomateSavings';
import AddBeneficiary from './operations/AddBeneficiary';
import TerminateAccount from './operations/TerminateAccount';
import RenewCard from './operations/RenewCard';
import ModifyLimits from './operations/ModifyLimits';
import YieldConsultation from './operations/YieldConsultation';
import WithdrawFromSavings from './operations/WithdrawFromSavings';
import DeclareFraud from './operations/DeclareFraud';

// Icons
import { BanknotesIcon } from './icons/BanknotesIcon';
import { CreditCardIcon } from './icons/CreditCardIcon';
import { WalletIcon } from './icons/WalletIcon';
import { ArrowUpCircleIcon } from './icons/ArrowUpCircleIcon';
import { PiggyBankIcon } from './icons/PiggyBankIcon';
import { UserPlusIcon } from './icons/UserPlusIcon';
import { AtSymbolIcon } from './icons/AtSymbolIcon';
import { KeyIcon } from './icons/KeyIcon';
import { LockClosedIcon } from './icons/LockClosedIcon';
import { ChartBarIcon } from './icons/ChartBarIcon';
import { ShieldExclamationIcon } from './icons/ShieldExclamationIcon';
import { PhoneIcon } from './icons/PhoneIcon';
import { DocumentTextIcon } from './icons/DocumentTextIcon';
import { ExclamationTriangleIcon } from './icons/ExclamationTriangleIcon';
import { ListBulletIcon } from './icons/ListBulletIcon';
import { CalendarDaysIcon } from './icons/CalendarDaysIcon';
import { ArrowPathIcon } from './icons/ArrowPathIcon';
import { UserGroupIcon } from './icons/UserGroupIcon';
import { UserMinusIcon } from './icons/UserMinusIcon';
import { ArrowsRightLeftIcon } from './icons/ArrowsRightLeftIcon';
import { ChartPieIcon } from './icons/ChartPieIcon';
import { ArrowDownTrayIcon } from './icons/ArrowDownTrayIcon';
import { FlagIcon } from './icons/FlagIcon';

interface OperationModalProps {
  operation: OperationType;
  account: Account;
  parameters: OperationParameters | null;
  updateAccount: React.Dispatch<React.SetStateAction<Account | null>>;
  onClose: () => void;
  onComplete: (message: string) => void;
}

const operationConfig = {
    [OpEnum.DEPOSIT]: { title: 'Effectuer un Dépôt', Icon: BanknotesIcon, color: 'green' },
    [OpEnum.WITHDRAWAL]: { title: 'Effectuer un Retrait', Icon: CreditCardIcon, color: 'red' },
    [OpEnum.CONSULTATION]: { title: 'Consultation de Compte', Icon: WalletIcon, color: 'cyan' },
    [OpEnum.RECHARGE]: { title: 'Virement & Recharge', Icon: ArrowUpCircleIcon, color: 'purple' },
    [OpEnum.SAVINGS]: { title: 'Alimenter mon Épargne', Icon: PiggyBankIcon, color: 'amber' },
    [OpEnum.CREATE_ACCOUNT]: { title: 'Ouvrir un Nouveau Compte', Icon: UserPlusIcon, color: 'blue' },
    [OpEnum.CHANGE_EMAIL]: { title: 'Changer votre E-mail', Icon: AtSymbolIcon, color: 'teal' },
    [OpEnum.FORGOT_PASSWORD]: { title: 'Réinitialiser le Mot de Passe', Icon: KeyIcon, color: 'yellow' },
    [OpEnum.ACCOUNT_LOCKED]: { title: 'Débloquer votre Compte', Icon: LockClosedIcon, color: 'orange' },
    [OpEnum.EXPENSE_SUMMARY]: { title: 'Résumé des Dépenses', Icon: ChartBarIcon, color: 'indigo' },
    [OpEnum.BLOCK_CARD]: { title: 'Bloquer votre Carte', Icon: ShieldExclamationIcon, color: 'red' },
    [OpEnum.ORDER_CARD]: { title: 'Commander une Carte', Icon: CreditCardIcon, color: 'sky' },
    [OpEnum.CONTACT_ADVISOR]: { title: 'Parler à un Conseiller', Icon: PhoneIcon, color: 'lime' },
    [OpEnum.REQUEST_STATEMENT]: { title: 'Demande de Relevé', Icon: DocumentTextIcon, color: 'emerald' },
    [OpEnum.REQUEST_PROOF]: { title: 'Justificatif de Virement', Icon: DocumentTextIcon, color: 'violet' },
    [OpEnum.DISPUTE_TRANSACTION]: { title: 'Contester une Opération', Icon: ExclamationTriangleIcon, color: 'rose' },
    [OpEnum.TRANSACTION_HISTORY]: { title: 'Historique des Opérations', Icon: ListBulletIcon, color: 'fuchsia' },
    [OpEnum.SCHEDULE_TRANSFER]: { title: 'Planifier un Virement', Icon: CalendarDaysIcon, color: 'pink' },
    [OpEnum.AUTOMATE_SAVINGS]: { title: 'Épargne Automatique', Icon: ArrowPathIcon, color: 'lime' },
    [OpEnum.ADD_BENEFICIARY]: { title: 'Ajouter un Bénéficiaire', Icon: UserGroupIcon, color: 'sky' },
    // New V2 Operations
    [OpEnum.TERMINATE_ACCOUNT]: { title: 'Résilier votre Compte', Icon: UserMinusIcon, color: 'rose' },
    [OpEnum.RENEW_CARD]: { title: 'Renouveler ma Carte', Icon: ArrowPathIcon, color: 'cyan' },
    [OpEnum.MODIFY_LIMITS]: { title: 'Modifier mes Plafonds', Icon: ArrowsRightLeftIcon, color: 'indigo' },
    [OpEnum.YIELD_CONSULTATION]: { title: 'Rendement de l\'Épargne', Icon: ChartPieIcon, color: 'amber' },
    [OpEnum.WITHDRAW_FROM_SAVINGS]: { title: 'Retrait depuis Épargne', Icon: ArrowDownTrayIcon, color: 'purple' },
    [OpEnum.DECLARE_FRAUD]: { title: 'Déclarer une Fraude', Icon: FlagIcon, color: 'red' },
};

const OperationModal: React.FC<OperationModalProps> = ({ operation, account, parameters, updateAccount, onClose, onComplete }) => {
  const [view, setView] = useState<'icon' | 'form'>('icon');
  
  // Tailwind JIT hint to ensure dynamic classes are generated.
  // bg-green-500/20 text-green-400
  // bg-red-500/20 text-red-400
  // bg-cyan-500/20 text-cyan-400
  // bg-purple-500/20 text-purple-400
  // bg-amber-500/20 text-amber-400
  // bg-blue-500/20 text-blue-400
  // bg-teal-500/20 text-teal-400
  // bg-yellow-500/20 text-yellow-400
  // bg-orange-500/20 text-orange-400
  // bg-indigo-500/20 text-indigo-400
  // bg-sky-500/20 text-sky-400
  // bg-lime-500/20 text-lime-400
  // bg-emerald-500/20 text-emerald-400
  // bg-violet-500/20 text-violet-400
  // bg-rose-500/20 text-rose-400
  // bg-fuchsia-500/20 text-fuchsia-400
  // bg-pink-500/20 text-pink-400

  useEffect(() => {
    setView('icon');
    const timer = setTimeout(() => {
        setView('form');
    }, 1200);
    return () => clearTimeout(timer);
  }, [operation]);


  const renderOperation = () => {
    const props = { account, updateAccount, onComplete, parameters };
    switch (operation) {
      case OpEnum.DEPOSIT: return <Deposit {...props} />;
      case OpEnum.WITHDRAWAL: return <Withdrawal {...props} />;
      case OpEnum.CONSULTATION: return <Consultation account={account} onComplete={onComplete} />;
      case OpEnum.RECHARGE: return <Recharge {...props} />;
      case OpEnum.SAVINGS: return <Savings {...props} />;
      case OpEnum.CREATE_ACCOUNT: return <CreateAccount onComplete={onComplete} />;
      case OpEnum.CHANGE_EMAIL: return <ChangeEmail onComplete={onComplete} />;
      case OpEnum.FORGOT_PASSWORD: return <ForgotPassword onComplete={onComplete} />;
      case OpEnum.ACCOUNT_LOCKED: return <AccountLocked onComplete={onComplete} />;
      case OpEnum.EXPENSE_SUMMARY: return <ExpenseSummary onComplete={onComplete} />;
      case OpEnum.BLOCK_CARD: return <BlockCard onComplete={onComplete} />;
      case OpEnum.ORDER_CARD: return <OrderCard onComplete={onComplete} />;
      case OpEnum.CONTACT_ADVISOR: return <ContactAdvisor onComplete={onComplete} />;
      case OpEnum.REQUEST_STATEMENT: return <RequestStatement onComplete={onComplete} />;
      case OpEnum.REQUEST_PROOF: return <RequestProof onComplete={onComplete} />;
      case OpEnum.DISPUTE_TRANSACTION: return <DisputeTransaction onComplete={onComplete} />;
      case OpEnum.TRANSACTION_HISTORY: return <TransactionHistory onComplete={onComplete} />;
      case OpEnum.SCHEDULE_TRANSFER: return <ScheduleTransfer parameters={parameters} onComplete={onComplete} />;
      case OpEnum.AUTOMATE_SAVINGS: return <AutomateSavings parameters={parameters} onComplete={onComplete} />;
      case OpEnum.ADD_BENEFICIARY: return <AddBeneficiary onComplete={onComplete} />;
      // V2
      case OpEnum.TERMINATE_ACCOUNT: return <TerminateAccount onComplete={onComplete} />;
      case OpEnum.RENEW_CARD: return <RenewCard onComplete={onComplete} />;
      case OpEnum.MODIFY_LIMITS: return <ModifyLimits onComplete={onComplete} />;
      case OpEnum.YIELD_CONSULTATION: return <YieldConsultation account={account} onComplete={onComplete} />;
      case OpEnum.WITHDRAW_FROM_SAVINGS: return <WithdrawFromSavings {...props} />;
      case OpEnum.DECLARE_FRAUD: return <DeclareFraud onComplete={onComplete} />;
      default: return null;
    }
  };

  const config = operationConfig[operation as keyof typeof operationConfig] || null;
  const needsAccountInfo = ![
      OpEnum.CREATE_ACCOUNT, 
      OpEnum.FORGOT_PASSWORD, 
      OpEnum.EXPENSE_SUMMARY, 
      OpEnum.CONTACT_ADVISOR, 
      OpEnum.ADD_BENEFICIARY,
      OpEnum.TERMINATE_ACCOUNT,
      OpEnum.RENEW_CARD,
      OpEnum.MODIFY_LIMITS,
      OpEnum.DECLARE_FRAUD
    ].includes(operation);

  const modalOverlayProps: any = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const modalContainerProps: any = {
    layout: true,
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  };

  return (
    <motion.div
      {...modalOverlayProps}
      className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        {...modalContainerProps}
        className="bg-gray-100/80 dark:bg-slate-800/50 border border-gray-300 dark:border-white/10 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence mode="wait">
            {view === 'icon' && config && (
                 <motion.div
                    {...{
                      key: "icon",
                      exit: { opacity: 0, scale: 0.5 },
                      transition: { duration: 0.3 }
                    } as any}
                    className="p-8 flex items-center justify-center h-64"
                >
                    <AnimatedOperationIcon operation={operation} />
                </motion.div>
            )}

            {view === 'form' && config && (
                 <motion.div
                    {...{
                      key: "form",
                      initial: { opacity: 0, y: 20 },
                      animate: { opacity: 1, y: 0 },
                      transition: { duration: 0.4, delay: 0.1 }
                    } as any}
                 >
                    <div className="p-8 pb-0">
                         <div className="flex flex-col items-center text-center mb-6">
                            <div className={`p-3 bg-${config.color}-500/20 rounded-full mb-3`}>
                                <config.Icon className={`w-10 h-10 text-${config.color}-500 dark:text-${config.color}-400`} />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{config.title}</h2>
                            {needsAccountInfo && (
                                <p className="text-slate-600 dark:text-slate-400 mt-1">Solde: {account.balance.toLocaleString('fr-FR')} FCFA</p>
                            )}
                         </div>
                    </div>
                    {renderOperation()}
                 </motion.div>
            )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default OperationModal;
