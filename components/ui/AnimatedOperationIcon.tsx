
import React from 'react';
import { motion } from 'framer-motion';
import { OperationType } from '../../types';
import { OperationType as OpEnum } from '../../types';

import { BanknotesIcon } from '../icons/BanknotesIcon';
import { CreditCardIcon } from '../icons/CreditCardIcon';
import { WalletIcon } from '../icons/WalletIcon';
import { ArrowUpCircleIcon } from '../icons/ArrowUpCircleIcon';
import { PiggyBankIcon } from '../icons/PiggyBankIcon';
import { UserPlusIcon } from '../icons/UserPlusIcon';
import { AtSymbolIcon } from '../icons/AtSymbolIcon';
import { KeyIcon } from '../icons/KeyIcon';
import { LockClosedIcon } from '../icons/LockClosedIcon';
import { ChartBarIcon } from '../icons/ChartBarIcon';
import { ShieldExclamationIcon } from '../icons/ShieldExclamationIcon';
import { PhoneIcon } from '../icons/PhoneIcon';
import { DocumentTextIcon } from '../icons/DocumentTextIcon';
import { ExclamationTriangleIcon } from '../icons/ExclamationTriangleIcon';
import { ListBulletIcon } from '../icons/ListBulletIcon';
import { CalendarDaysIcon } from '../icons/CalendarDaysIcon';
import { ArrowPathIcon } from '../icons/ArrowPathIcon';
import { UserMinusIcon } from '../icons/UserMinusIcon';
import { ArrowsRightLeftIcon } from '../icons/ArrowsRightLeftIcon';
import { ChartPieIcon } from '../icons/ChartPieIcon';
import { ArrowDownTrayIcon } from '../icons/ArrowDownTrayIcon';
import { FlagIcon } from '../icons/FlagIcon';
import { UserGroupIcon } from '../icons/UserGroupIcon';


interface AnimatedOperationIconProps {
  operation: OperationType;
}

const operationConfig = {
    [OpEnum.DEPOSIT]: { Icon: BanknotesIcon, color: 'green' },
    [OpEnum.WITHDRAWAL]: { Icon: CreditCardIcon, color: 'red' },
    [OpEnum.CONSULTATION]: { Icon: WalletIcon, color: 'cyan' },
    [OpEnum.RECHARGE]: { Icon: ArrowUpCircleIcon, color: 'purple' },
    [OpEnum.SAVINGS]: { Icon: PiggyBankIcon, color: 'amber' },
    [OpEnum.CREATE_ACCOUNT]: { Icon: UserPlusIcon, color: 'blue' },
    [OpEnum.CHANGE_EMAIL]: { Icon: AtSymbolIcon, color: 'teal' },
    [OpEnum.FORGOT_PASSWORD]: { Icon: KeyIcon, color: 'yellow' },
    [OpEnum.ACCOUNT_LOCKED]: { Icon: LockClosedIcon, color: 'orange' },
    [OpEnum.EXPENSE_SUMMARY]: { Icon: ChartBarIcon, color: 'indigo' },
    [OpEnum.BLOCK_CARD]: { Icon: ShieldExclamationIcon, color: 'red' },
    [OpEnum.ORDER_CARD]: { Icon: CreditCardIcon, color: 'sky' },
    [OpEnum.CONTACT_ADVISOR]: { Icon: PhoneIcon, color: 'lime' },
    [OpEnum.REQUEST_STATEMENT]: { Icon: DocumentTextIcon, color: 'emerald' },
    [OpEnum.REQUEST_PROOF]: { Icon: DocumentTextIcon, color: 'violet' },
    [OpEnum.DISPUTE_TRANSACTION]: { Icon: ExclamationTriangleIcon, color: 'rose' },
    [OpEnum.TRANSACTION_HISTORY]: { Icon: ListBulletIcon, color: 'fuchsia' },
    [OpEnum.SCHEDULE_TRANSFER]: { Icon: CalendarDaysIcon, color: 'pink' },
    [OpEnum.AUTOMATE_SAVINGS]: { Icon: ArrowPathIcon, color: 'lime' },
    [OpEnum.ADD_BENEFICIARY]: { Icon: UserGroupIcon, color: 'sky' },
    [OpEnum.TERMINATE_ACCOUNT]: { Icon: UserMinusIcon, color: 'rose' },
    [OpEnum.RENEW_CARD]: { Icon: ArrowPathIcon, color: 'cyan' },
    [OpEnum.MODIFY_LIMITS]: { Icon: ArrowsRightLeftIcon, color: 'indigo' },
    [OpEnum.YIELD_CONSULTATION]: { Icon: ChartPieIcon, color: 'amber' },
    [OpEnum.WITHDRAW_FROM_SAVINGS]: { Icon: ArrowDownTrayIcon, color: 'purple' },
    [OpEnum.DECLARE_FRAUD]: { Icon: FlagIcon, color: 'red' },
    
    // Fallbacks
    [OpEnum.UNKNOWN]: { Icon: WalletIcon, color: 'gray' },
    [OpEnum.GREETING]: { Icon: WalletIcon, color: 'gray' },
    [OpEnum.NONE]: { Icon: WalletIcon, color: 'gray' },
};

const AnimatedOperationIcon: React.FC<AnimatedOperationIconProps> = ({ operation }) => {
    const config = operationConfig[operation as keyof typeof operationConfig] || operationConfig[OpEnum.UNKNOWN];
    const { Icon, color } = config;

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
    // bg-gray-500/20 text-gray-400

    return (
        <motion.div
            {...{
                initial: { scale: 0, rotate: -90 },
                animate: { scale: 1, rotate: 0 },
                transition: { type: 'spring', stiffness: 260, damping: 20, delay: 0.2 },
            }}
            className={`p-6 bg-${color}-500/20 rounded-full`}
        >
            <Icon className={`w-24 h-24 text-${color}-400`} />
        </motion.div>
    );
};

export default AnimatedOperationIcon;