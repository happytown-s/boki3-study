import type { Question } from '../core/types';

export const questions: Question[] = [
  {
    id: 1,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "When merchandise costing 50,000 yen is sold for 80,000 yen on credit, what is the correct journal entry?",
    options: [
    { text: "(Debit) Accounts Receivable 80,000 / (Credit) Sales 80,000", correct: true },
    { text: "(Debit) Cash 80,000 / (Credit) Sales 80,000", correct: false },
    { text: "(Debit) Accounts Receivable 50,000 / (Credit) Sales 50,000", correct: false },
    { text: "(Debit) Sales 80,000 / (Credit) Accounts Receivable 80,000", correct: false }
    ],
    explanation: "When selling on credit (掛け売上), Accounts Receivable (売掛金) is debited (asset increases) and Sales (売上) is credited (revenue increases). The amount is the selling price of 80,000 yen. The cost of goods sold is recorded separately.",
  },
  {
    id: 2,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "Merchandise worth 100,000 yen is purchased on credit. What is the correct journal entry?",
    options: [
    { text: "(Debit) Purchases 100,000 / (Credit) Accounts Payable 100,000", correct: true },
    { text: "(Debit) Merchandise 100,000 / (Credit) Cash 100,000", correct: false },
    { text: "(Debit) Accounts Payable 100,000 / (Credit) Purchases 100,000", correct: false },
    { text: "(Debit) Purchases 100,000 / (Credit) Cash 100,000", correct: false }
    ],
    explanation: "When purchasing merchandise on credit (掛け買入), Purchases (仕入) is debited (expense increases) and Accounts Payable (買掛金) is credited (liability increases). Since it's on credit, cash is not involved.",
  },
  {
    id: 3,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "A customer returns merchandise that was sold for 30,000 yen on credit. What is the correct journal entry for the return?",
    options: [
    { text: "(Debit) Sales Returns 30,000 / (Credit) Accounts Receivable 30,000", correct: true },
    { text: "(Debit) Accounts Receivable 30,000 / (Credit) Sales Returns 30,000", correct: false },
    { text: "(Debit) Cash 30,000 / (Credit) Sales 30,000", correct: false },
    { text: "(Debit) Purchases 30,000 / (Credit) Accounts Payable 30,000", correct: false }
    ],
    explanation: "A sales return (売上戻し) reverses the original sale. Sales Returns (売上戻し) is debited (contra-revenue increases) and Accounts Receivable (売掛金) is credited (asset decreases). This reduces both revenue and the amount owed by the customer.",
  },
  {
    id: 4,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "The business receives 200,000 yen from a customer who previously bought on credit. What is the correct journal entry?",
    options: [
    { text: "(Debit) Cash 200,000 / (Credit) Accounts Receivable 200,000", correct: true },
    { text: "(Debit) Accounts Receivable 200,000 / (Credit) Cash 200,000", correct: false },
    { text: "(Debit) Sales 200,000 / (Credit) Cash 200,000", correct: false },
    { text: "(Debit) Cash 200,000 / (Credit) Sales 200,000", correct: false }
    ],
    explanation: "Receiving payment from a customer (掛け代金回収) reduces the Accounts Receivable (asset decreases → credit) and increases Cash (asset increases → debit). No revenue is recorded here since revenue was already recognized at the time of sale.",
  },
  {
    id: 5,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "The business pays 150,000 yen to a supplier for a previous credit purchase. What is the correct journal entry?",
    options: [
    { text: "(Debit) Accounts Payable 150,000 / (Credit) Cash 150,000", correct: true },
    { text: "(Debit) Cash 150,000 / (Credit) Accounts Payable 150,000", correct: false },
    { text: "(Debit) Purchases 150,000 / (Credit) Cash 150,000", correct: false },
    { text: "(Debit) Accounts Payable 150,000 / (Credit) Purchases 150,000", correct: false }
    ],
    explanation: "Paying a supplier (掛け代金支払い) reduces the Accounts Payable (liability decreases → debit) and reduces Cash (asset decreases → credit). The expense was already recorded when the purchase was made.",
  },
  {
    id: 6,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "Office supplies worth 20,000 yen are purchased in cash. What is the correct journal entry?",
    options: [
    { text: "(Debit) Supplies Expense 20,000 / (Credit) Cash 20,000", correct: true },
    { text: "(Debit) Cash 20,000 / (Credit) Supplies Expense 20,000", correct: false },
    { text: "(Debit) Office Equipment 20,000 / (Credit) Cash 20,000", correct: false },
    { text: "(Debit) Supplies 20,000 / (Credit) Accounts Payable 20,000", correct: false }
    ],
    explanation: "Purchasing supplies for cash increases the Supplies Expense (expense increases → debit) and decreases Cash (asset decreases → credit). If the supplies are significant and will last beyond the period, they might be recorded as an asset (消耗品) instead.",
  },
  {
    id: 7,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "A note receivable of 300,000 yen is collected at maturity. What is the correct journal entry?",
    options: [
    { text: "(Debit) Cash 300,000 / (Credit) Notes Receivable 300,000", correct: true },
    { text: "(Debit) Notes Receivable 300,000 / (Credit) Cash 300,000", correct: false },
    { text: "(Debit) Cash 300,000 / (Credit) Accounts Receivable 300,000", correct: false },
    { text: "(Debit) Accounts Receivable 300,000 / (Credit) Notes Receivable 300,000", correct: false }
    ],
    explanation: "Collecting a note receivable at maturity (手形代金回収) increases Cash (debit) and decreases Notes Receivable (credit). The note was originally created to replace an accounts receivable, and now it converts to cash.",
  },
  {
    id: 8,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "The business issues a note payable of 500,000 yen to settle an accounts payable. What is the correct journal entry?",
    options: [
    { text: "(Debit) Accounts Payable 500,000 / (Credit) Notes Payable 500,000", correct: true },
    { text: "(Debit) Notes Payable 500,000 / (Credit) Accounts Payable 500,000", correct: false },
    { text: "(Debit) Cash 500,000 / (Credit) Notes Payable 500,000", correct: false },
    { text: "(Debit) Accounts Payable 500,000 / (Credit) Cash 500,000", correct: false }
    ],
    explanation: "Issuing a note payable to settle accounts payable (支払手形の振出し) converts one liability into another. Accounts Payable decreases (debit) and Notes Payable increases (credit). No cash is involved in this transaction.",
  },
  {
    id: 9,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "The owner invests 1,000,000 yen in cash into the business. What is the correct journal entry?",
    options: [
    { text: "(Debit) Cash 1,000,000 / (Credit) Capital 1,000,000", correct: true },
    { text: "(Debit) Capital 1,000,000 / (Credit) Cash 1,000,000", correct: false },
    { text: "(Debit) Cash 1,000,000 / (Credit) Revenue 1,000,000", correct: false },
    { text: "(Debit) Owner's Drawings 1,000,000 / (Credit) Cash 1,000,000", correct: false }
    ],
    explanation: "When the owner invests capital (元入れ), Cash increases (debit) and Capital (資本金) increases (credit). This is not revenue — it's an increase in the owner's equity. Capital is always credited when it increases.",
  },
  {
    id: 10,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "The business purchases a delivery truck for 800,000 yen in cash. What is the correct journal entry?",
    options: [
    { text: "(Debit) Vehicles 800,000 / (Credit) Cash 800,000", correct: true },
    { text: "(Debit) Vehicles Expense 800,000 / (Credit) Cash 800,000", correct: false },
    { text: "(Debit) Cash 800,000 / (Credit) Vehicles 800,000", correct: false },
    { text: "(Debit) Delivery Expense 800,000 / (Credit) Cash 800,000", correct: false }
    ],
    explanation: "A delivery truck is a long-term asset (車両運搬具), not an expense. Vehicles increases (debit) and Cash decreases (credit). Assets purchased for long-term use are recorded at cost, not expensed immediately.",
  },
  {
    id: 11,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "Rent expense of 60,000 yen is paid in cash. What is the correct journal entry?",
    options: [
    { text: "(Debit) Rent Expense 60,000 / (Credit) Cash 60,000", correct: true },
    { text: "(Debit) Cash 60,000 / (Credit) Rent Expense 60,000", correct: false },
    { text: "(Debit) Prepaid Rent 60,000 / (Credit) Cash 60,000", correct: false },
    { text: "(Debit) Rent Payable 60,000 / (Credit) Cash 60,000", correct: false }
    ],
    explanation: "Paying rent increases Rent Expense (debit) and decreases Cash (credit). If the rent were paid in advance for future periods, it would be recorded as Prepaid Rent (前払房租) instead of an expense.",
  },
  {
    id: 12,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "Merchandise worth 40,000 yen is returned to a supplier from a previous credit purchase. What is the correct journal entry?",
    options: [
    { text: "(Debit) Accounts Payable 40,000 / (Credit) Purchase Returns 40,000", correct: true },
    { text: "(Debit) Purchase Returns 40,000 / (Credit) Accounts Payable 40,000", correct: false },
    { text: "(Debit) Cash 40,000 / (Credit) Purchase Returns 40,000", correct: false },
    { text: "(Debit) Accounts Payable 40,000 / (Credit) Purchases 40,000", correct: false }
    ],
    explanation: "A purchase return (仕入戻し) reduces the liability to the supplier and reduces the purchase cost. Accounts Payable is debited (liability decreases) and Purchase Returns (仕入戻し) is credited (contra-expense increases, reducing total purchases).",
  },
  {
    id: 13,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "A cash discount of 2,000 yen is received when paying a supplier's invoice of 100,000 yen within the discount period. What is the correct journal entry?",
    options: [
    { text: "(Debit) Accounts Payable 100,000 / (Credit) Cash 98,000 / (Credit) Purchase Discounts 2,000", correct: true },
    { text: "(Debit) Accounts Payable 100,000 / (Credit) Cash 100,000", correct: false },
    { text: "(Debit) Accounts Payable 98,000 / (Credit) Cash 98,000", correct: false },
    { text: "(Debit) Purchase Discounts 2,000 / (Credit) Cash 2,000", correct: false }
    ],
    explanation: "A cash discount received (仕入割引) means paying less than the full amount owed. Accounts Payable is debited for the full 100,000, Cash is credited for the actual payment of 98,000, and Purchase Discounts (仕入割引) is credited for the 2,000 saved.",
  },
  {
    id: 14,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "A cash discount of 3,000 yen is granted to a customer who pays their invoice of 150,000 yen within the discount period. What is the correct journal entry?",
    options: [
    { text: "(Debit) Cash 147,000 / (Debit) Sales Discounts 3,000 / (Credit) Accounts Receivable 150,000", correct: true },
    { text: "(Debit) Cash 150,000 / (Credit) Accounts Receivable 150,000", correct: false },
    { text: "(Debit) Cash 147,000 / (Credit) Accounts Receivable 147,000", correct: false },
    { text: "(Debit) Sales Discounts 3,000 / (Credit) Cash 3,000", correct: false }
    ],
    explanation: "A cash discount granted (売上割引) reduces the amount collected. Cash is debited for 147,000 (actual receipt), Sales Discounts (売上割引) is debited for 3,000 (expense), and Accounts Receivable is credited for the full 150,000 to eliminate the receivable.",
  },
  {
    id: 15,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "The business receives a note receivable of 200,000 yen from a customer to settle their account. What is the correct journal entry?",
    options: [
    { text: "(Debit) Notes Receivable 200,000 / (Credit) Accounts Receivable 200,000", correct: true },
    { text: "(Debit) Accounts Receivable 200,000 / (Credit) Notes Receivable 200,000", correct: false },
    { text: "(Debit) Notes Receivable 200,000 / (Credit) Sales 200,000", correct: false },
    { text: "(Debit) Cash 200,000 / (Credit) Notes Receivable 200,000", correct: false }
    ],
    explanation: "Receiving a promissory note from a customer (受取手形の受入れ) converts Accounts Receivable into Notes Receivable. Notes Receivable is debited (asset increases) and Accounts Receivable is credited (asset decreases). The total owed doesn't change, just the form.",
  },
  {
    id: 16,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "Depreciation expense of 50,000 yen is recorded for equipment. What is the correct journal entry?",
    options: [
    { text: "(Debit) Depreciation Expense 50,000 / (Credit) Accumulated Depreciation 50,000", correct: true },
    { text: "(Debit) Depreciation Expense 50,000 / (Credit) Equipment 50,000", correct: false },
    { text: "(Debit) Equipment 50,000 / (Credit) Accumulated Depreciation 50,000", correct: false },
    { text: "(Debit) Accumulated Depreciation 50,000 / (Credit) Depreciation Expense 50,000", correct: false }
    ],
    explanation: "Depreciation (減価償却) is recorded by debiting Depreciation Expense and crediting Accumulated Depreciation (減価償却累計額), NOT by directly reducing the asset account. The contra-asset account Accumulated Depreciation accumulates the total depreciation over time.",
  },
  {
    id: 17,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "Salaries of 300,000 yen are paid to employees in cash. What is the correct journal entry?",
    options: [
    { text: "(Debit) Salaries Expense 300,000 / (Credit) Cash 300,000", correct: true },
    { text: "(Debit) Cash 300,000 / (Credit) Salaries Expense 300,000", correct: false },
    { text: "(Debit) Salaries Payable 300,000 / (Credit) Cash 300,000", correct: false },
    { text: "(Debit) Salaries Expense 300,000 / (Credit) Salaries Payable 300,000", correct: false }
    ],
    explanation: "Paying salaries increases Salaries Expense (debit) and decreases Cash (credit). If salaries were incurred but not yet paid, Salaries Payable (未払費用) would be credited instead. Here, cash is actually paid.",
  },
  {
    id: 18,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "The business takes out a bank loan of 2,000,000 yen. What is the correct journal entry?",
    options: [
    { text: "(Debit) Cash 2,000,000 / (Credit) Borrowings 2,000,000", correct: true },
    { text: "(Debit) Borrowings 2,000,000 / (Credit) Cash 2,000,000", correct: false },
    { text: "(Debit) Cash 2,000,000 / (Credit) Capital 2,000,000", correct: false },
    { text: "(Debit) Cash 2,000,000 / (Credit) Revenue 2,000,000", correct: false }
    ],
    explanation: "Taking a loan increases Cash (debit) and creates a liability — Borrowings (借入金) (credit). This is not capital investment by the owner and not revenue. It must be repaid in the future with interest.",
  },
  {
    id: 19,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "Insurance premium of 120,000 yen for one year is paid in advance. What is the correct journal entry?",
    options: [
    { text: "(Debit) Prepaid Insurance 120,000 / (Credit) Cash 120,000", correct: true },
    { text: "(Debit) Insurance Expense 120,000 / (Credit) Cash 120,000", correct: false },
    { text: "(Debit) Cash 120,000 / (Credit) Prepaid Insurance 120,000", correct: false },
    { text: "(Debit) Insurance Expense 120,000 / (Credit) Prepaid Insurance 120,000", correct: false }
    ],
    explanation: "Prepaid insurance (前払保険料) is an asset because the benefit extends to future periods. Prepaid Insurance is debited (asset increases) and Cash is credited (asset decreases). The expense will be recognized monthly as coverage is used.",
  },
  {
    id: 20,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "Interest income of 5,000 yen is received in cash. What is the correct journal entry?",
    options: [
    { text: "(Debit) Cash 5,000 / (Credit) Interest Income 5,000", correct: true },
    { text: "(Debit) Interest Income 5,000 / (Credit) Cash 5,000", correct: false },
    { text: "(Debit) Interest Expense 5,000 / (Credit) Cash 5,000", correct: false },
    { text: "(Debit) Cash 5,000 / (Credit) Interest Expense 5,000", correct: false }
    ],
    explanation: "Receiving interest income increases Cash (debit) and increases Interest Income (受取利息) (credit). Interest income is a revenue account, and revenue accounts increase with credits.",
  },
  {
    id: 21,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "The owner withdraws 100,000 yen from the business for personal use. What is the correct journal entry?",
    options: [
    { text: "(Debit) Owner's Drawings 100,000 / (Credit) Cash 100,000", correct: true },
    { text: "(Debit) Cash 100,000 / (Credit) Owner's Drawings 100,000", correct: false },
    { text: "(Debit) Owner's Drawings 100,000 / (Credit) Capital 100,000", correct: false },
    { text: "(Debit) Salaries Expense 100,000 / (Credit) Cash 100,000", correct: false }
    ],
    explanation: "Owner's withdrawals (引出金) are not expenses. Owner's Drawings is debited (equity decreases) and Cash is credited (asset decreases). At the end of the period, drawings are closed to Capital, reducing the owner's equity.",
  },
  {
    id: 22,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "Merchandise is sold for 60,000 yen in cash. What is the correct journal entry?",
    options: [
    { text: "(Debit) Cash 60,000 / (Credit) Sales 60,000", correct: true },
    { text: "(Debit) Accounts Receivable 60,000 / (Credit) Sales 60,000", correct: false },
    { text: "(Debit) Sales 60,000 / (Credit) Cash 60,000", correct: false },
    { text: "(Debit) Cash 60,000 / (Credit) Merchandise 60,000", correct: false }
    ],
    explanation: "A cash sale (現金売上) increases Cash (debit) and increases Sales (credit). The amount is the selling price, not the cost. The cost of goods sold is recorded in a separate entry.",
  },
  {
    id: 23,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "Merchandise is purchased for 40,000 yen in cash. What is the correct journal entry?",
    options: [
    { text: "(Debit) Purchases 40,000 / (Credit) Cash 40,000", correct: true },
    { text: "(Debit) Merchandise 40,000 / (Credit) Cash 40,000", correct: false },
    { text: "(Debit) Cash 40,000 / (Credit) Purchases 40,000", correct: false },
    { text: "(Debit) Purchases 40,000 / (Credit) Accounts Payable 40,000", correct: false }
    ],
    explanation: "A cash purchase (現金仕入) increases Purchases (expense increases → debit) and decreases Cash (asset decreases → credit). In the periodic inventory system used in Boki Level 3, purchases are recorded in the Purchases account.",
  },
  {
    id: 24,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "A cash register shortage of 1,000 yen is discovered at the end of the day (actual cash 49,000 vs. recorded 50,000). What is the correct journal entry?",
    options: [
    { text: "(Debit) Cash Shortage 1,000 / (Credit) Cash 1,000", correct: true },
    { text: "(Debit) Cash 1,000 / (Credit) Cash Shortage 1,000", correct: false },
    { text: "(Debit) Sales 1,000 / (Credit) Cash 1,000", correct: false },
    { text: "(Debit) Cash Over 1,000 / (Credit) Cash 1,000", correct: false }
    ],
    explanation: "A cash shortage (現金過不足) is an expense/loss. Cash Shortage (現金過不足) is debited and Cash is credited to adjust the cash balance to the actual amount. If there were an overage, Cash would be debited and Cash Overage credited.",
  },
  {
    id: 25,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "The business endorses (transfers) a note receivable of 250,000 yen to a supplier to settle an accounts payable. What is the correct journal entry?",
    options: [
    { text: "(Debit) Accounts Payable 250,000 / (Credit) Notes Receivable 250,000", correct: true },
    { text: "(Debit) Notes Payable 250,000 / (Credit) Notes Receivable 250,000", correct: false },
    { text: "(Debit) Accounts Payable 250,000 / (Credit) Notes Payable 250,000", correct: false },
    { text: "(Debit) Notes Receivable 250,000 / (Credit) Accounts Payable 250,000", correct: false }
    ],
    explanation: "Endorsing a note receivable to a supplier (手形の裏書譲渡) reduces Accounts Payable (debit) and reduces Notes Receivable (credit). The note is transferred to settle the obligation. Both an asset and a liability decrease.",
  },
  {
    id: 26,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "The business dishonors a note payable of 400,000 yen at maturity and converts it back to accounts payable. What is the correct journal entry?",
    options: [
    { text: "(Debit) Notes Payable 400,000 / (Credit) Accounts Payable 400,000", correct: true },
    { text: "(Debit) Accounts Payable 400,000 / (Credit) Notes Payable 400,000", correct: false },
    { text: "(Debit) Notes Payable 400,000 / (Credit) Cash 400,000", correct: false },
    { text: "(Debit) Cash 400,000 / (Credit) Notes Payable 400,000", correct: false }
    ],
    explanation: "When a note payable is dishonored (不渡り) at maturity and converted back, Notes Payable decreases (debit) and Accounts Payable increases (credit). The liability changes form but still exists.",
  },
  {
    id: 27,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "The business receives utility bill of 15,000 yen but has not paid it yet. What is the correct journal entry?",
    options: [
    { text: "(Debit) Utilities Expense 15,000 / (Credit) Accounts Payable 15,000", correct: true },
    { text: "(Debit) Utilities Expense 15,000 / (Credit) Cash 15,000", correct: false },
    { text: "(Debit) Accounts Payable 15,000 / (Credit) Utilities Expense 15,000", correct: false },
    { text: "(Debit) Prepaid Utilities 15,000 / (Credit) Cash 15,000", correct: false }
    ],
    explanation: "When an expense is incurred but not yet paid (発生主義), the expense is still recorded. Utilities Expense is debited and Accounts Payable (未払金) is credited. This follows the accrual basis of accounting.",
  },
  {
    id: 28,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "Advertising expense of 80,000 yen is paid in cash. What is the correct journal entry?",
    options: [
    { text: "(Debit) Advertising Expense 80,000 / (Credit) Cash 80,000", correct: true },
    { text: "(Debit) Prepaid Advertising 80,000 / (Credit) Cash 80,000", correct: false },
    { text: "(Debit) Cash 80,000 / (Credit) Advertising Expense 80,000", correct: false },
    { text: "(Debit) Advertising Expense 80,000 / (Credit) Accounts Payable 80,000", correct: false }
    ],
    explanation: "Advertising Expense (広告宣伝費) increases with a debit, and Cash decreases with a credit. Since advertising benefits the current period, it is expensed immediately rather than recorded as a prepaid asset.",
  },
  {
    id: 29,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "In the trial balance, the Sales account has a balance of 500,000 yen. On which side of the trial balance should this be recorded?",
    options: [
    { text: "Credit side", correct: true },
    { text: "Debit side", correct: false },
    { text: "Both debit and credit sides", correct: false },
    { text: "It is not recorded in the trial balance", correct: false }
    ],
    explanation: "Sales is a revenue account with a normal credit balance. In the trial balance (試算表), all accounts are listed with their normal balances on the appropriate side. Revenue accounts always appear on the credit side.",
  },
  {
    id: 30,
    category: 'sho-mondai',
    categoryLabel: '仕訳',
    question: "In the trial balance, the Purchases account has a balance of 300,000 yen. On which side should this be recorded?",
    options: [
    { text: "Debit side", correct: true },
    { text: "Credit side", correct: false },
    { text: "Both debit and credit sides", correct: false },
    { text: "It is not recorded in the trial balance", correct: false }
    ],
    explanation: "Purchases (仕入) is an expense account with a normal debit balance. In the trial balance, expense accounts are always recorded on the debit side. Revenue accounts go on the credit side.",
  },
];
