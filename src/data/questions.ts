import type { Question } from '../core/types';
import { quizConfig } from './config';
import { questions as knowledgeQ } from './knowledge';
import { questions as shoMondaiQ } from './sho-mondai';
import { questions as accountTransferQ } from './account-transfer';
import { questions as financialStatementsQ } from './financial-statements';
import { questions as trialBalanceQ } from './trial-balance';
import { questions as inventoryMethodsQ } from './inventory-methods';

export const allQuestions: Question[] = [
  ...knowledgeQ,
  ...shoMondaiQ,
  ...accountTransferQ,
  ...financialStatementsQ,
  ...trialBalanceQ,
  ...inventoryMethodsQ,
];

export const categories = quizConfig.categories.map((cat) => ({
  id: cat.id,
  label: cat.label,
  icon: cat.icon,
}));

export { quizConfig };
