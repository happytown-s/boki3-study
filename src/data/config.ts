import type { QuizConfig } from '../core/types';

export const quizConfig: QuizConfig = {
  id: 'boki3',
  title: '日商簿記3級',
  description: '日商簿記検定3級 対策アプリ — 200問6分野',
  passLine: 60,
  examQuestions: 50,
  examTimeLimit: 60,
  categories: [
    {
      id: 'knowledge',
      name: '基礎知識',
      label: '簿記の基礎',
      icon: '📖',
      file: () => import('./knowledge').then(m => m.questions),
    },
    {
      id: 'sho-mondai',
      name: '仕訳問題',
      label: '仕訳',
      icon: '✏️',
      file: () => import('./sho-mondai').then(m => m.questions),
    },
    {
      id: 'account-transfer',
      name: '勘定記入',
      label: '勘定記入',
      icon: '📒',
      file: () => import('./account-transfer').then(m => m.questions),
    },
    {
      id: 'financial-statements',
      name: '財務諸表',
      label: '財務諸表',
      icon: '📊',
      file: () => import('./financial-statements').then(m => m.questions),
    },
    {
      id: 'trial-balance',
      name: '試算表',
      label: '試算表',
      icon: '📋',
      file: () => import('./trial-balance').then(m => m.questions),
    },
    {
      id: 'inventory-methods',
      name: '棚卸資産',
      label: '棚卸資産',
      icon: '📦',
      file: () => import('./inventory-methods').then(m => m.questions),
    },
  ],
  termsFile: () => import('./terms').then(m => m.terms),
};
