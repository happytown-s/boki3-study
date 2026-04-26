import type { Question } from '../core/types';

export const questions: Question[] = [
  {
    id: 1,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "If the debit total of a trial balance is 5,000,000 yen and the credit total is 4,980,000 yen, what is the likely cause?",
    options: [
    { text: "A journal entry was posted with 20,000 yen on the debit side only", correct: true },
    { text: "A journal entry was completely omitted", correct: false },
    { text: "Both debit and credit totals are always equal", correct: false },
    { text: "The difference should be divided by 2 to find the error", correct: false }
    ],
    explanation: "A 20,000 yen difference could mean a debit was posted without a corresponding credit (or vice versa). When trial balance totals don't match, dividing the difference by 2 is a common diagnostic technique — if the result matches a ledger balance, that account may have been posted to the wrong side.",
  },
  {
    id: 2,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "The unadjusted trial balance shows Prepaid Insurance of 120,000 yen. The adjusting entry for one month's insurance (1/12 of annual premium) is:",
    options: [
    { text: "(Debit) Insurance Expense 10,000 / (Credit) Prepaid Insurance 10,000", correct: true },
    { text: "(Debit) Prepaid Insurance 10,000 / (Credit) Insurance Expense 10,000", correct: false },
    { text: "(Debit) Insurance Expense 120,000 / (Credit) Prepaid Insurance 120,000", correct: false },
    { text: "(Debit) Prepaid Insurance 120,000 / (Credit) Insurance Expense 120,000", correct: false }
    ],
    explanation: "One month of insurance has expired: 120,000 ÷ 12 = 10,000 yen. Insurance Expense is debited (expense incurred) and Prepaid Insurance is credited (asset decreases). After adjustment, Prepaid Insurance is 110,000 yen.",
  },
  {
    id: 3,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "Equipment costing 600,000 yen with a useful life of 5 years and no residual value. Using straight-line depreciation, what is the annual adjusting entry?",
    options: [
    { text: "(Debit) Depreciation Expense 120,000 / (Credit) Accumulated Depreciation 120,000", correct: true },
    { text: "(Debit) Depreciation Expense 120,000 / (Credit) Equipment 120,000", correct: false },
    { text: "(Debit) Equipment 120,000 / (Credit) Accumulated Depreciation 120,000", correct: false },
    { text: "(Debit) Depreciation Expense 600,000 / (Credit) Equipment 600,000", correct: false }
    ],
    explanation: "Straight-line depreciation: (Cost - Residual Value) ÷ Useful Life = (600,000 - 0) ÷ 5 = 120,000 yen per year. The asset account is NOT reduced directly; instead, Accumulated Depreciation (contra-asset) is credited.",
  },
  {
    id: 4,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "Equipment costing 1,000,000 yen with a useful life of 10 years and residual value of 100,000 yen. What is the annual depreciation expense using the straight-line method?",
    options: [
    { text: "90,000 yen", correct: true },
    { text: "100,000 yen", correct: false },
    { text: "1,000,000 yen", correct: false },
    { text: "110,000 yen", correct: false }
    ],
    explanation: "Straight-line depreciation = (Cost - Residual Value) ÷ Useful Life = (1,000,000 - 100,000) ÷ 10 = 900,000 ÷ 10 = 90,000 yen per year. The residual value (残存価額) is the estimated value at the end of useful life.",
  },
  {
    id: 5,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "Salaries of 200,000 yen for the last 5 days of December have been earned by employees but not yet paid. What is the adjusting entry?",
    options: [
    { text: "(Debit) Salaries Expense 200,000 / (Credit) Salaries Payable 200,000", correct: true },
    { text: "(Debit) Salaries Payable 200,000 / (Credit) Salaries Expense 200,000", correct: false },
    { text: "(Debit) Salaries Expense 200,000 / (Credit) Cash 200,000", correct: false },
    { text: "(Debit) Cash 200,000 / (Credit) Salaries Payable 200,000", correct: false }
    ],
    explanation: "Accrued salaries (未払費用) must be recorded under accrual basis. Salaries Expense is debited (expense incurred) and Salaries Payable (未払費用) is credited (liability created). Cash is not affected until actual payment.",
  },
  {
    id: 6,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "Interest revenue of 3,000 yen has been earned but not yet received by month-end. What is the adjusting entry?",
    options: [
    { text: "(Debit) Interest Receivable 3,000 / (Credit) Interest Income 3,000", correct: true },
    { text: "(Debit) Interest Income 3,000 / (Credit) Interest Receivable 3,000", correct: false },
    { text: "(Debit) Cash 3,000 / (Credit) Interest Income 3,000", correct: false },
    { text: "(Debit) Interest Receivable 3,000 / (Credit) Cash 3,000", correct: false }
    ],
    explanation: "Accrued interest revenue (未収収益) follows the accrual basis. Interest Receivable (asset) is debited and Interest Income (revenue) is credited. The cash will be received in a future period.",
  },
  {
    id: 7,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "The unadjusted trial balance shows Supplies of 30,000 yen. A physical count shows 10,000 yen of supplies on hand. What is the adjusting entry?",
    options: [
    { text: "(Debit) Supplies Expense 20,000 / (Credit) Supplies 20,000", correct: true },
    { text: "(Debit) Supplies Expense 10,000 / (Credit) Supplies 10,000", correct: false },
    { text: "(Debit) Supplies 20,000 / (Credit) Supplies Expense 20,000", correct: false },
    { text: "(Debit) Supplies Expense 30,000 / (Credit) Supplies 30,000", correct: false }
    ],
    explanation: "Supplies used = Beginning balance - Ending inventory = 30,000 - 10,000 = 20,000 yen. Supplies Expense is debited for the amount used, and Supplies (asset) is credited to reduce it to the actual amount on hand.",
  },
  {
    id: 8,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "In a worksheet (精算表), the Adjusted Trial Balance columns are prepared by:",
    options: [
    { text: "Combining the unadjusted trial balance amounts with the adjustment amounts", correct: true },
    { text: "Copying the unadjusted trial balance as-is", correct: false },
    { text: "Using only the adjustment amounts", correct: false },
    { text: "Using the post-closing trial balance amounts", correct: false }
    ],
    explanation: "The Adjusted Trial Balance (修正後試算表) in the worksheet is prepared by extending the unadjusted trial balance amounts with the adjustments. If both are on the same side, they are added; if on different sides, the adjustment is subtracted.",
  },
  {
    id: 9,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "After all adjustments, the adjusted trial balance debit total equals the credit total. This means:",
    options: [
    { text: "The ledger is in balance, but it does not guarantee no errors exist", correct: true },
    { text: "All journal entries are definitely correct", correct: false },
    { text: "No adjusting entries were needed", correct: false },
    { text: "The financial statements will automatically be correct", correct: false }
    ],
    explanation: "Equal debit and credit totals prove mathematical equality (借貸平均の原則) but do NOT guarantee correctness. Errors like posting to the wrong account, wrong amount on both sides, or omitting a transaction entirely would not cause an imbalance.",
  },
  {
    id: 10,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "Rent of 360,000 yen was paid for 12 months starting April 1. The fiscal year ends December 31. What is the adjusting entry on December 31?",
    options: [
    { text: "(Debit) Rent Expense 270,000 / (Credit) Prepaid Rent 270,000", correct: true },
    { text: "(Debit) Rent Expense 360,000 / (Credit) Prepaid Rent 360,000", correct: false },
    { text: "(Debit) Rent Expense 90,000 / (Credit) Prepaid Rent 90,000", correct: false },
    { text: "(Debit) Prepaid Rent 90,000 / (Credit) Rent Expense 90,000", correct: false }
    ],
    explanation: "9 months have passed (April through December). Monthly rent = 360,000 ÷ 12 = 30,000 yen. Expense for 9 months = 30,000 × 9 = 270,000 yen. Rent Expense is debited and Prepaid Rent is credited. Remaining Prepaid Rent = 90,000 yen (3 months).",
  },
  {
    id: 11,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "The business received 240,000 yen for a one-year service contract starting October 1. The fiscal year ends December 31. What is the adjusting entry?",
    options: [
    { text: "(Debit) Unearned Revenue 60,000 / (Credit) Service Revenue 60,000", correct: true },
    { text: "(Debit) Service Revenue 60,000 / (Credit) Unearned Revenue 60,000", correct: false },
    { text: "(Debit) Unearned Revenue 240,000 / (Credit) Service Revenue 240,000", correct: false },
    { text: "(Debit) Service Revenue 180,000 / (Credit) Unearned Revenue 180,000", correct: false }
    ],
    explanation: "3 months of the contract have elapsed (Oct–Dec). Revenue earned = 240,000 ÷ 12 × 3 = 60,000 yen. Unearned Revenue (前受収益/負債) is debited (liability decreases) and Service Revenue is credited (revenue recognized).",
  },
  {
    id: 12,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "In the worksheet, expense accounts with debit balances in the Adjusted Trial Balance are extended to which column?",
    options: [
    { text: "Income Statement Debit column", correct: true },
    { text: "Income Statement Credit column", correct: false },
    { text: "Balance Sheet Debit column", correct: false },
    { text: "Balance Sheet Credit column", correct: false }
    ],
    explanation: "In the worksheet, expense accounts (with debit balances) are extended to the Income Statement Debit column. Revenue accounts (with credit balances) go to the Income Statement Credit column. The difference between these columns is the net income or net loss.",
  },
  {
    id: 13,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "In the worksheet, asset accounts with debit balances are extended to which column?",
    options: [
    { text: "Balance Sheet Debit column", correct: true },
    { text: "Balance Sheet Credit column", correct: false },
    { text: "Income Statement Debit column", correct: false },
    { text: "Income Statement Credit column", correct: false }
    ],
    explanation: "In the worksheet, asset accounts (debit balances) and expense accounts go to the Balance Sheet Debit or Income Statement Debit column respectively. Asset and liability/equity accounts go to the Balance Sheet columns; revenue and expense accounts go to the Income Statement columns.",
  },
  {
    id: 14,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "The worksheet shows Income Statement Debit total of 800,000 yen and Credit total of 1,000,000 yen. What does this mean?",
    options: [
    { text: "Net income of 200,000 yen", correct: true },
    { text: "Net loss of 200,000 yen", correct: false },
    { text: "The worksheet has an error", correct: false },
    { text: "Total revenue is 800,000 yen", correct: false }
    ],
    explanation: "Income Statement Debit contains expenses (800,000), Credit contains revenues (1,000,000). When Credits > Debits, the difference is net income (200,000 yen). This net income is added to both the Income Statement Debit and Balance Sheet Credit columns to balance the worksheet.",
  },
  {
    id: 15,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "If the Income Statement Credit total is 600,000 yen and Debit total is 700,000 yen in the worksheet, what is the result?",
    options: [
    { text: "Net loss of 100,000 yen", correct: true },
    { text: "Net income of 100,000 yen", correct: false },
    { text: "The trial balance is in error", correct: false },
    { text: "Gross profit of 100,000 yen", correct: false }
    ],
    explanation: "When Income Statement Debit (expenses: 700,000) > Credit (revenue: 600,000), the business has a net loss of 100,000 yen. The net loss is added to the Income Statement Credit and Balance Sheet Debit columns.",
  },
  {
    id: 16,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "In the worksheet, after extending all accounts, the Balance Sheet Debit total and Credit total are not equal. What must be done?",
    options: [
    { text: "Add the net income (or net loss) amount to both the Income Statement and Balance Sheet columns to balance", correct: true },
    { text: "Change the account balances until they match", correct: false },
    { text: "Create a new account called 'Difference'", correct: false },
    { text: "This situation should never occur in a properly prepared worksheet", correct: false }
    ],
    explanation: "The net income or loss is the balancing figure. Net income is added to the Income Statement Debit (to match Credit = revenue) and to the Balance Sheet Credit (increasing equity). Net loss goes to Income Statement Credit and Balance Sheet Debit.",
  },
  {
    id: 17,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "In the adjusted trial balance, Accumulated Depreciation—Equipment has a balance of 200,000 yen. Where is this amount placed in the worksheet?",
    options: [
    { text: "Balance Sheet Credit column", correct: true },
    { text: "Balance Sheet Debit column", correct: false },
    { text: "Income Statement Credit column", correct: false },
    { text: "Income Statement Debit column", correct: false }
    ],
    explanation: "Accumulated Depreciation is a contra-asset with a credit balance. It is extended to the Balance Sheet Credit column. On the actual balance sheet, it appears as a deduction from the related asset account.",
  },
  {
    id: 18,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "What is the purpose of a post-closing trial balance?",
    options: [
    { text: "To verify that all temporary accounts have been closed and only permanent accounts remain", correct: true },
    { text: "To prepare adjusting entries", correct: false },
    { text: "To record daily transactions", correct: false },
    { text: "To calculate net income", correct: false }
    ],
    explanation: "After closing entries, only permanent (real) accounts — assets, liabilities, and equity — should have balances. The post-closing trial balance (繰越試算表) confirms this. All temporary (nominal) accounts — revenues, expenses, and drawings — should have zero balances.",
  },
  {
    id: 19,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "In a worksheet, which of the following accounts would be extended to the Income Statement columns?",
    options: [
    { text: "Sales, Purchases, Rent Expense", correct: true },
    { text: "Cash, Accounts Receivable, Capital", correct: false },
    { text: "Equipment, Accumulated Depreciation, Notes Payable", correct: false },
    { text: "Prepaid Insurance, Salaries Payable", correct: false }
    ],
    explanation: "The Income Statement columns contain temporary (nominal) accounts: revenues (Sales) and expenses (Purchases, Rent Expense). Permanent (real) accounts like Cash, Equipment, Capital, and liabilities go to the Balance Sheet columns.",
  },
  {
    id: 20,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "The unadjusted trial balance shows a debit balance of 50,000 yen for Interest Receivable. Interest of 5,000 yen has accrued but is not yet recorded. After adjustment, what is the Interest Receivable balance?",
    options: [
    { text: "55,000 yen (debit)", correct: true },
    { text: "45,000 yen (debit)", correct: false },
    { text: "50,000 yen (debit)", correct: false },
    { text: "5,000 yen (debit)", correct: false }
    ],
    explanation: "The existing 50,000 yen plus the new accrual of 5,000 yen = 55,000 yen. Interest Receivable (asset, debit balance) increases with a debit. The adjusting entry is: Debit Interest Receivable 5,000 / Credit Interest Income 5,000.",
  },
  {
    id: 21,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "A machine costs 500,000 yen, has a residual value of 50,000 yen, and a useful life of 5 years. What is the net book value after 3 years using straight-line depreciation?",
    options: [
    { text: "230,000 yen", correct: true },
    { text: "350,000 yen", correct: false },
    { text: "200,000 yen", correct: false },
    { text: "170,000 yen", correct: false }
    ],
    explanation: "Annual depreciation = (500,000 - 50,000) ÷ 5 = 90,000 yen. After 3 years: Accumulated Depreciation = 90,000 × 3 = 270,000 yen. Net book value = 500,000 - 270,000 = 230,000 yen.",
  },
  {
    id: 22,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "A trial balance has a difference of 4,000 yen between debit and credit totals. Which error detection technique involves dividing the difference by 9?",
    options: [
    { text: "Checking for a transposition error or slide error", correct: true },
    { text: "Checking for a missing journal entry", correct: false },
    { text: "Checking for a wrong account posting", correct: false },
    { text: "Checking for duplicate entries", correct: false }
    ],
    explanation: "If the difference is divisible by 9, it likely indicates a transposition error (e.g., writing 54 instead of 45) or a slide error (e.g., writing 5,400 instead of 540). Both types of errors produce differences divisible by 9.",
  },
  {
    id: 23,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "In the worksheet, the Unearned Revenue account has a credit balance of 100,000 yen after adjustments (60,000 yen remains unearned). Where is it extended?",
    options: [
    { text: "Balance Sheet Credit column", correct: true },
    { text: "Income Statement Credit column", correct: false },
    { text: "Balance Sheet Debit column", correct: false },
    { text: "Income Statement Debit column", correct: false }
    ],
    explanation: "Unearned Revenue (前受収益) is a liability. Even after adjustment, the remaining unearned portion (100,000 yen after adjusting for 40,000 yen earned) stays as a liability on the Balance Sheet Credit column. The earned portion was moved to revenue in the adjustment.",
  },
  {
    id: 24,
    category: 'trial-balance',
    categoryLabel: '試算表',
    question: "The adjusted trial balance shows Merchandise Inventory (ending) of 200,000 yen and Purchases of 500,000 yen. Cost of Goods Sold would be calculated as:",
    options: [
    { text: "Beginning Inventory + Purchases - Ending Inventory", correct: true },
    { text: "Purchases - Ending Inventory only", correct: false },
    { text: "Beginning Inventory + Purchases only", correct: false },
    { text: "Ending Inventory - Purchases", correct: false }
    ],
    explanation: "COGS = Beginning Inventory + Net Purchases - Ending Inventory (売上原価 = 期首商品棚卸高 + 純仕入高 - 期末商品棚卸高). This formula calculates the cost of the merchandise that was actually sold during the period. The beginning inventory comes from the prior period's ending inventory.",
  },
];
