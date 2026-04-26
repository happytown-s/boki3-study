import type { Question } from '../core/types';

export const questions: Question[] = [
  {
    id: 1,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "When Cash is debited in the journal entry, which side of the Cash account in the general ledger should it be posted to?",
    options: [
    { text: "Debit side (left side)", correct: true },
    { text: "Credit side (right side)", correct: false },
    { text: "Both sides", correct: false },
    { text: "It depends on the transaction type", correct: false }
    ],
    explanation: "Journal debits are posted to the debit side of the respective ledger account. Cash is an asset, so debits increase it. In the general ledger (元帳), the debit side is the left side and the credit side is the right side.",
  },
  {
    id: 2,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "When Sales is credited in the journal entry, which side of the Sales account in the general ledger should it be posted to?",
    options: [
    { text: "Credit side (right side)", correct: true },
    { text: "Debit side (left side)", correct: false },
    { text: "Both sides", correct: false },
    { text: "Neither side — it goes to a subsidiary ledger", correct: false }
    ],
    explanation: "Journal credits are posted to the credit side of the respective ledger account. Sales is a revenue account, so credits increase it. The credit side is the right side of the T-account in the general ledger.",
  },
  {
    id: 3,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "A journal entry debits Accounts Receivable and credits Sales for 50,000 yen. To which accounts in the general ledger should each part be posted?",
    options: [
    { text: "Debit side of Accounts Receivable / Credit side of Sales", correct: true },
    { text: "Credit side of Accounts Receivable / Debit side of Sales", correct: false },
    { text: "Debit side of both accounts", correct: false },
    { text: "Credit side of both accounts", correct: false }
    ],
    explanation: "Each part of a compound journal entry is posted to its respective account in the general ledger. The debit part goes to the debit (left) side of the debited account, and the credit part goes to the credit (right) side of the credited account.",
  },
  {
    id: 4,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "In the cash book (現金出納帳), cash sales of 30,000 yen are recorded on which side?",
    options: [
    { text: "Debit side (receipts)", correct: true },
    { text: "Credit side (payments)", correct: false },
    { text: "Both sides equally", correct: false },
    { text: "In a separate section", correct: false }
    ],
    explanation: "In the cash book, all cash receipts (現金の入金) are recorded on the debit (left) side, and all cash payments (現金の出金) are on the credit (right) side. Cash sales bring cash in, so they go on the debit side.",
  },
  {
    id: 5,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "In the cash book, rent payment of 50,000 yen in cash is recorded on which side?",
    options: [
    { text: "Credit side (payments)", correct: true },
    { text: "Debit side (receipts)", correct: false },
    { text: "Both sides", correct: false },
    { text: "It is recorded in the general journal only", correct: false }
    ],
    explanation: "Cash payments (出金) are recorded on the credit (right) side of the cash book. Paying rent reduces cash, so it is a credit entry in the cash book. The corresponding debit goes to Rent Expense in the general ledger.",
  },
  {
    id: 6,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "The sales journal (売上帳) is a subsidiary book that records what type of transactions?",
    options: [
    { text: "All credit sales transactions", correct: true },
    { text: "All sales transactions including cash", correct: false },
    { text: "All purchase transactions", correct: false },
    { text: "All cash receipt transactions", correct: false }
    ],
    explanation: "The sales journal (売上帳) is a special journal that records only credit sales (掛け売上) transactions. Cash sales are recorded in the cash book instead. Each credit sale entry includes the date, customer name, and amount.",
  },
  {
    id: 7,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "The purchase journal (仕入帳) records which type of transactions?",
    options: [
    { text: "All credit purchase transactions", correct: true },
    { text: "All purchase transactions including cash", correct: false },
    { text: "Only merchandise returned to suppliers", correct: false },
    { text: "All payment transactions", correct: false }
    ],
    explanation: "The purchase journal (仕入帳) records only credit purchases (掛け仕入). Cash purchases are recorded in the cash book. Each entry includes the date, supplier name, and purchase amount.",
  },
  {
    id: 8,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "At the end of the month, the total credit sales from the sales journal (e.g., 500,000 yen) is posted to the general ledger. What is the posting?",
    options: [
    { text: "(Debit) Accounts Receivable 500,000 / (Credit) Sales 500,000", correct: true },
    { text: "(Debit) Sales 500,000 / (Credit) Accounts Receivable 500,000", correct: false },
    { text: "(Debit) Cash 500,000 / (Credit) Sales 500,000", correct: false },
    { text: "No posting is needed to the general ledger", correct: false }
    ],
    explanation: "The total of the sales journal is posted as a single entry to the general ledger at month-end. Accounts Receivable is debited (total credit sales increase receivables) and Sales is credited (total revenue earned). Individual customer accounts are posted to the accounts receivable subsidiary ledger.",
  },
  {
    id: 9,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "At the end of the month, the total credit purchases from the purchase journal (e.g., 350,000 yen) is posted to the general ledger. What is the posting?",
    options: [
    { text: "(Debit) Purchases 350,000 / (Credit) Accounts Payable 350,000", correct: true },
    { text: "(Debit) Accounts Payable 350,000 / (Credit) Purchases 350,000", correct: false },
    { text: "(Debit) Purchases 350,000 / (Credit) Cash 350,000", correct: false },
    { text: "No posting is needed", correct: false }
    ],
    explanation: "The total of the purchase journal is posted as a single entry. Purchases is debited (total expenses from credit purchases) and Accounts Payable is credited (total obligations to suppliers). Individual supplier accounts are in the accounts payable subsidiary ledger.",
  },
  {
    id: 10,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "When posting from the cash book to the general ledger at month-end, the total of the debit side (receipts) of the cash book is posted how?",
    options: [
    { text: "Only the credit side of Cash account in the general ledger needs the total posting", correct: false },
    { text: "The debit side total is already reflected in the cash book; the cash book IS the Cash account", correct: true },
    { text: "Both debit and credit totals are posted to the general ledger Cash account", correct: false },
    { text: "Only the debit side is posted to the Sales account", correct: false }
    ],
    explanation: "In the account-based cash book system (勘定式現金出納帳), the cash book itself serves as the Cash account in the general ledger. The debit and credit sides of the cash book are the debit and credit sides of the Cash account. However, the columns for other accounts (like Sales, Purchases) are posted to their respective general ledger accounts.",
  },
  {
    id: 11,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "In the general ledger, if the Cash account has a debit balance of 200,000 yen, what does this mean?",
    options: [
    { text: "The business has 200,000 yen in cash on hand", correct: true },
    { text: "The business owes 200,000 yen in cash", correct: false },
    { text: "Cash has been overdrawn by 200,000 yen", correct: false },
    { text: "The cash account has an error", correct: false }
    ],
    explanation: "Cash is an asset account with a normal debit balance. A debit balance means the business has that amount of cash available. If cash had a credit balance (unusual), it would indicate an overdraft.",
  },
  {
    id: 12,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "The accounts receivable subsidiary ledger (得意先元帳) shows a customer balance of 80,000 yen. This means:",
    options: [
    { text: "The customer owes the business 80,000 yen", correct: true },
    { text: "The business owes the customer 80,000 yen", correct: false },
    { text: "The customer has paid 80,000 yen", correct: false },
    { text: "The business has a credit balance with the customer", correct: false }
    ],
    explanation: "The accounts receivable subsidiary ledger tracks individual customer balances. A debit balance (normal) means the customer owes the business money from credit sales that have not yet been paid.",
  },
  {
    id: 13,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "The total of the accounts receivable subsidiary ledger should equal what in the general ledger?",
    options: [
    { text: "The Accounts Receivable controlling account balance", correct: true },
    { text: "The Sales account balance", correct: false },
    { text: "The Cash account balance", correct: false },
    { text: "The total of the accounts payable subsidiary ledger", correct: false }
    ],
    explanation: "The total of all individual customer balances in the accounts receivable subsidiary ledger (得意先元帳) must equal the Accounts Receivable controlling account (統制勘定) balance in the general ledger. This is a key internal control check.",
  },
  {
    id: 14,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "A journal entry has a debit to Rent Expense of 60,000 yen and a credit to Cash of 60,000 yen. When posting to the general ledger, the credit to Cash is posted to:",
    options: [
    { text: "The credit side of the Cash account", correct: true },
    { text: "The debit side of the Cash account", correct: false },
    { text: "The debit side of the Rent Expense account", correct: false },
    { text: "A subsidiary ledger", correct: false }
    ],
    explanation: "Credits in journal entries are always posted to the credit (right) side of the corresponding ledger account. The credit to Cash reduces the cash balance, so it goes on the credit side of the Cash account in the general ledger.",
  },
  {
    id: 15,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "In the three-column cash book, the three columns typically represent:",
    options: [
    { text: "Debit, Credit, and Balance", correct: true },
    { text: "Date, Amount, and Description", correct: false },
    { text: "Cash, Bank, and Discounts", correct: false },
    { text: "Sales, Purchases, and Other", correct: false }
    ],
    explanation: "The three-column (多桁式) cash book typically has Debit (receipts), Credit (payments), and Balance columns. Some versions include additional columns for common accounts like Sales and Purchases to simplify posting.",
  },
  {
    id: 16,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "What is the purpose of cross-referencing between the general journal and the general ledger?",
    options: [
    { text: "To trace transactions between records and verify accuracy", correct: true },
    { text: "To increase the number of required journal entries", correct: false },
    { text: "To eliminate the need for a trial balance", correct: false },
    { text: "To convert all entries to cash basis", correct: false }
    ],
    explanation: "Cross-referencing (照合) means recording the ledger account number in the journal and the journal page number in the ledger. This creates a traceable link between records, allowing auditors and accountants to quickly locate and verify any transaction.",
  },
  {
    id: 17,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "When posting a credit sale to the accounts receivable subsidiary ledger, the entry is posted to:",
    options: [
    { text: "The debit side of the individual customer's account", correct: true },
    { text: "The credit side of the individual customer's account", correct: false },
    { text: "The credit side of the Sales account", correct: false },
    { text: "The general journal only", correct: false }
    ],
    explanation: "Credit sales increase what the customer owes. In the customer's account in the subsidiary ledger, this is recorded on the debit side (左方). The corresponding credit goes to Sales in the general ledger.",
  },
  {
    id: 18,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "In a multi-column (多桁式) cash book, separate columns are often provided for which accounts?",
    options: [
    { text: "Sales and Purchases", correct: true },
    { text: "Capital and Drawings", correct: false },
    { text: "Depreciation and Accumulated Depreciation", correct: false },
    { text: "Notes Receivable and Notes Payable", correct: false }
    ],
    explanation: "Multi-column cash books provide special columns for frequently used accounts, typically Sales (売上) and Purchases (仕入). This reduces the number of individual postings needed to the general ledger, as column totals can be posted as single entries.",
  },
  {
    id: 19,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "At the end of the period, the cash book shows: debit total 1,500,000 yen (including Sales column total 800,000 yen) and credit total 1,200,000 yen (including Purchases column total 600,000 yen). What is posted to the general ledger?",
    options: [
    { text: "Sales column: Credit Sales 800,000; Purchases column: Debit Purchases 600,000; Remaining debit and credit amounts posted to various accounts", correct: true },
    { text: "Only the net cash increase of 300,000 yen is posted", correct: false },
    { text: "All amounts are posted to Cash account only", correct: false },
    { text: "Nothing is posted — the cash book is sufficient", correct: false }
    ],
    explanation: "Column totals for Sales and Purchases are posted to their respective general ledger accounts. The remaining entries (not in special columns) must be posted individually to their respective accounts. The net cash balance is inherent in the cash book.",
  },
  {
    id: 20,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "What does it mean when the total of the accounts receivable subsidiary ledger does NOT equal the Accounts Receivable controlling account?",
    options: [
    { text: "There is a posting error that must be found and corrected", correct: true },
    { text: "This is normal and expected at month-end", correct: false },
    { text: "The subsidiary ledger balance should be adjusted to match", correct: false },
    { text: "The controlling account should be adjusted to match", correct: false }
    ],
    explanation: "The subsidiary ledger total must ALWAYS equal the controlling account. If they don't match, there is a posting error — a transaction may have been posted to one but not the other, or amounts may differ. The error must be found and corrected.",
  },
  {
    id: 21,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "The notes receivable register (受取手形記入帳) records information about:",
    options: [
    { text: "All notes receivable received, including drawer, payee, amount, maturity date, and due date", correct: true },
    { text: "Only dishonored notes", correct: false },
    { text: "Notes payable issued by the business", correct: false },
    { text: "Cash receipts from note collections", correct: false }
    ],
    explanation: "The notes receivable register is a subsidiary book that records detailed information about each note receivable: the drawer (振出人), payee (受取人), face amount, issue date, maturity date, and any discounting or endorsement details.",
  },
  {
    id: 22,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "When a customer pays their account, the payment is recorded in the accounts receivable subsidiary ledger on which side?",
    options: [
    { text: "Credit side", correct: true },
    { text: "Debit side", correct: false },
    { text: "Both sides", correct: false },
    { text: "It is not recorded in the subsidiary ledger", correct: false }
    ],
    explanation: "When a customer pays, their account balance decreases. In the subsidiary ledger, this is recorded on the credit side (右方), reducing the debit balance. The corresponding debit goes to Cash in the general ledger or cash book.",
  },
  {
    id: 23,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "A compound journal entry involves:",
    options: [
    { text: "Two or more debits, two or more credits, or a combination", correct: true },
    { text: "Only one debit and one credit", correct: false },
    { text: "Only adjusting entries at period-end", correct: false },
    { text: "Only closing entries", correct: false }
    ],
    explanation: "A compound journal entry (複合仕訳) has more than two accounts — it could have multiple debits, multiple credits, or both. Simple entries have one debit and one credit. Compound entries are common when one transaction affects several accounts.",
  },
  {
    id: 24,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "What is the main advantage of using special journals (特殊仕訳帳) instead of only a general journal?",
    options: [
    { text: "It reduces repetitive posting work by summarizing similar transactions", correct: true },
    { text: "It eliminates the need for a general ledger", correct: false },
    { text: "It prevents all types of errors", correct: false },
    { text: "It is required by tax law", correct: false }
    ],
    explanation: "Special journals (like sales journal, purchase journal, cash book) group similar transactions together. Instead of posting each transaction individually, only the column totals are posted to the general ledger at period-end, greatly reducing posting work.",
  },
  {
    id: 25,
    category: 'account-transfer',
    categoryLabel: '勘定記入',
    question: "When merchandise is returned by a customer, the return is recorded in the subsidiary ledger on which side of the customer's account?",
    options: [
    { text: "Credit side", correct: true },
    { text: "Debit side", correct: false },
    { text: "Both sides", correct: false },
    { text: "A new account is opened", correct: false }
    ],
    explanation: "A sales return reduces the customer's outstanding balance, so it is recorded on the credit side of the customer's account in the subsidiary ledger. The corresponding debit goes to Sales Returns in the general ledger.",
  },
];
