import type { Question } from '../core/types';

export const questions: Question[] = [
  {
    id: 1,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the basic accounting equation?",
    options: [
    { text: "Assets = Liabilities + Owner's Equity", correct: true },
    { text: "Revenue - Expenses = Profit", correct: false },
    { text: "Assets + Liabilities = Owner's Equity", correct: false },
    { text: "Debits = Credits", correct: false }
    ],
    explanation: "The fundamental accounting equation (貸借平衡の原理) states that Assets = Liabilities + Owner's Equity. Every business transaction must keep this equation in balance. This is the foundation of double-entry bookkeeping.",
  },
  {
    id: 2,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What does 'double-entry bookkeeping' (複式簿記) mean?",
    options: [
    { text: "Every transaction is recorded with at least one debit and one credit of equal amounts", correct: true },
    { text: "Every transaction is recorded twice in the same account", correct: false },
    { text: "Each account is maintained in two separate books", correct: false },
    { text: "Only debit entries are recorded", correct: false }
    ],
    explanation: "Double-entry bookkeeping means every transaction affects at least two accounts — one (or more) is debited and one (or more) is credited, with total debits always equaling total credits. This system provides built-in error detection through the trial balance.",
  },
  {
    id: 3,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "Which of the following accounts normally has a DEBIT balance?",
    options: [
    { text: "Cash", correct: true },
    { text: "Accounts Payable", correct: false },
    { text: "Sales", correct: false },
    { text: "Capital", correct: false }
    ],
    explanation: "Cash is an asset account, and assets normally have debit balances. Accounts Payable (liability), Sales (revenue), and Capital (equity) normally have credit balances.",
  },
  {
    id: 4,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "Which of the following accounts normally has a CREDIT balance?",
    options: [
    { text: "Sales Revenue", correct: true },
    { text: "Purchases", correct: false },
    { text: "Cash", correct: false },
    { text: "Accounts Receivable", correct: false }
    ],
    explanation: "Sales Revenue is a revenue account, and revenue accounts normally have credit balances. Purchases (expense), Cash (asset), and Accounts Receivable (asset) normally have debit balances.",
  },
  {
    id: 5,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the rule for debiting and crediting asset accounts?",
    options: [
    { text: "Debit increases, credit decreases", correct: true },
    { text: "Credit increases, debit decreases", correct: false },
    { text: "Both debit and credit increase", correct: false },
    { text: "Both debit and credit decrease", correct: false }
    ],
    explanation: "Asset accounts follow the rule: Debit to increase (借方増加), Credit to decrease (貸方減少). This is the fundamental rule for all asset accounts including Cash, Accounts Receivable, Merchandise Inventory, Equipment, etc.",
  },
  {
    id: 6,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the rule for debiting and crediting liability accounts?",
    options: [
    { text: "Credit increases, debit decreases", correct: true },
    { text: "Debit increases, credit decreases", correct: false },
    { text: "Both debit and credit increase", correct: false },
    { text: "Both debit and credit decrease", correct: false }
    ],
    explanation: "Liability accounts follow the opposite rule of assets: Credit to increase (貸方増加), Debit to decrease (借方減少). This includes Accounts Payable, Notes Payable, Borrowings, Salaries Payable, etc.",
  },
  {
    id: 7,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the rule for debiting and crediting equity accounts?",
    options: [
    { text: "Credit increases, debit decreases", correct: true },
    { text: "Debit increases, credit decreases", correct: false },
    { text: "Both debit and credit increase", correct: false },
    { text: "Debits and credits don't affect equity", correct: false }
    ],
    explanation: "Equity accounts (Capital, etc.) follow the same rule as liabilities: Credit to increase, Debit to decrease. Owner's Drawings is an exception — it increases with a debit (reducing total equity).",
  },
  {
    id: 8,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the rule for debiting and crediting revenue accounts?",
    options: [
    { text: "Credit increases, debit decreases", correct: true },
    { text: "Debit increases, credit decreases", correct: false },
    { text: "Revenue accounts are not affected by debits and credits", correct: false },
    { text: "Both debit and credit increase revenue", correct: false }
    ],
    explanation: "Revenue accounts increase with credits and decrease with debits. When revenue is earned, the revenue account is credited. Contra-revenue accounts like Sales Returns follow the opposite rule (debit to increase).",
  },
  {
    id: 9,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the rule for debiting and crediting expense accounts?",
    options: [
    { text: "Debit increases, credit decreases", correct: true },
    { text: "Credit increases, debit decreases", correct: false },
    { text: "Expense accounts are not affected by debits and credits", correct: false },
    { text: "Both debit and credit increase expenses", correct: false }
    ],
    explanation: "Expense accounts increase with debits and decrease with credits. This is the same rule as asset accounts. When an expense is incurred, the expense account is debited.",
  },
  {
    id: 10,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is a trial balance (試算表)?",
    options: [
    { text: "A list of all accounts with their debit or credit balances to verify mathematical equality", correct: true },
    { text: "A financial statement showing profit or loss", correct: false },
    { text: "A record of daily transactions", correct: false },
    { text: "A list of all employees and their salaries", correct: false }
    ],
    explanation: "A trial balance lists all general ledger accounts with their debit or credit balances at a specific point in time. Its primary purpose is to verify that total debits equal total credits (借貸平均の原則), confirming mathematical accuracy of the ledger.",
  },
  {
    id: 11,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What are the three types of trial balances?",
    options: [
    { text: "Unadjusted (残高試算表), Adjusted (修正後試算表), and Post-closing (繰越試算表)", correct: true },
    { text: "Debit, Credit, and Balanced", correct: false },
    { text: "Monthly, Quarterly, and Annual", correct: false },
    { text: "Preliminary, Final, and Corrected", correct: false }
    ],
    explanation: "Three types of trial balances: (1) Unadjusted trial balance (残高試算表) — before adjustments; (2) Adjusted trial balance (修正後試算表) — after adjustments; (3) Post-closing trial balance (繰越試算表) — after closing entries, showing only permanent accounts.",
  },
  {
    id: 12,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What does 'accrual basis accounting' (発生主義) mean?",
    options: [
    { text: "Revenue is recognized when earned and expenses when incurred, regardless of when cash is received or paid", correct: true },
    { text: "Revenue and expenses are only recorded when cash changes hands", correct: false },
    { text: "Revenue is recorded when the invoice is sent", correct: false },
    { text: "Only expenses are recorded when they are paid", correct: false }
    ],
    explanation: "Under accrual basis (発生主義), revenue is recognized when it is earned (not when cash is received), and expenses are recognized when they are incurred (not when paid). This is contrasted with cash basis (現金主義), which records transactions only when cash changes hands.",
  },
  {
    id: 13,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the difference between cash basis (現金主義) and accrual basis (発生主義) accounting?",
    options: [
    { text: "Cash basis records when cash moves; accrual basis records when economic events occur", correct: true },
    { text: "They are the same thing with different names", correct: false },
    { text: "Cash basis is used for large corporations; accrual for small businesses", correct: false },
    { text: "Cash basis is more accurate than accrual basis", correct: false }
    ],
    explanation: "Cash basis recognizes transactions only when cash is received or paid. Accrual basis recognizes revenue when earned and expenses when incurred, regardless of cash timing. Japanese commercial law generally requires accrual basis for businesses.",
  },
  {
    id: 14,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What are temporary (nominal) accounts?",
    options: [
    { text: "Revenue, expense, and drawing accounts that are closed at the end of each period", correct: true },
    { text: "Asset and liability accounts that are never closed", correct: false },
    { text: "Accounts used only for one transaction", correct: false },
    { text: "Accounts that are temporarily incorrect", correct: false }
    ],
    explanation: "Temporary accounts (期間計算項目/仮勘定) include all revenue, expense, and drawing accounts. They accumulate data for one accounting period and are closed (zeroed out) at period-end. Their balances are transferred to permanent accounts through the closing process.",
  },
  {
    id: 15,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What are permanent (real) accounts?",
    options: [
    { text: "Asset, liability, and equity accounts whose balances carry forward to the next period", correct: true },
    { text: "Accounts that are closed at the end of each period", correct: false },
    { text: "Only cash and bank accounts", correct: false },
    { text: "Accounts used for adjustments only", correct: false }
    ],
    explanation: "Permanent accounts (期末整理項目/実勘定) include assets, liabilities, and equity. Their balances are NOT closed at period-end but carry forward to the next accounting period. They appear on the balance sheet.",
  },
  {
    id: 16,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is depreciation (減価償却)?",
    options: [
    { text: "The systematic allocation of the cost of a tangible asset over its useful life", correct: true },
    { text: "The decrease in the market value of an asset", correct: false },
    { text: "The cash set aside to replace an asset", correct: false },
    { text: "The physical deterioration of an asset", correct: false }
    ],
    explanation: "Depreciation is the systematic allocation of a tangible fixed asset's cost over its estimated useful life. It is a cost allocation process, NOT a valuation method. The asset's market value may differ significantly from its book value.",
  },
  {
    id: 17,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is straight-line depreciation (定額法)?",
    options: [
    { text: "An equal amount of depreciation is expensed each year over the asset's useful life", correct: true },
    { text: "A decreasing amount of depreciation is expensed each year", correct: false },
    { text: "Depreciation is based on the asset's actual usage", correct: false },
    { text: "No depreciation is recorded until the asset is sold", correct: false }
    ],
    explanation: "Straight-line depreciation (定額法) spreads the depreciable cost (Cost - Residual Value) evenly over the useful life. Each year's depreciation is the same amount. Formula: (Cost - Residual Value) ÷ Useful Life = Annual Depreciation.",
  },
  {
    id: 18,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is residual value (残存価額)?",
    options: [
    { text: "The estimated value of an asset at the end of its useful life", correct: true },
    { text: "The original purchase price of an asset", correct: false },
    { text: "The current market value of an asset", correct: false },
    { text: "The amount of depreciation already recorded", correct: false }
    ],
    explanation: "Residual value (残存価額/ salvage value) is the estimated amount an asset can be sold for at the end of its useful life. It is subtracted from cost to determine the depreciable amount. The asset is not depreciated below its residual value.",
  },
  {
    id: 19,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is 'useful life' (耐用年数)?",
    options: [
    { text: "The estimated period over which an asset is expected to provide economic benefits", correct: true },
    { text: "The actual physical lifespan of an asset", correct: false },
    { text: "The warranty period of an asset", correct: false },
    { text: "The time until an asset needs its first repair", correct: false }
    ],
    explanation: "Useful life (耐用年数) is the period over which an asset is expected to be used by the business. It may be shorter than the physical life of the asset. In Japan, the tax law provides standard useful lives for different asset types.",
  },
  {
    id: 20,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What are 'closing entries' (閉鎖仕訳)?",
    options: [
    { text: "Journal entries made at the end of the period to transfer temporary account balances to permanent accounts", correct: true },
    { text: "Entries made when closing the business permanently", correct: false },
    { text: "Entries made to open new accounts for the next period", correct: false },
    { text: "Entries made when selling the business", correct: false }
    ],
    explanation: "Closing entries are made at the end of each accounting period to: (1) Close revenue accounts to Income Summary, (2) Close expense accounts to Income Summary, (3) Close Income Summary to Capital, (4) Close Drawings to Capital. This resets temporary accounts for the next period.",
  },
  {
    id: 21,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the purpose of Income Summary (損益集合勘定)?",
    options: [
    { text: "A temporary account used to accumulate revenue and expense amounts before transferring net income or loss to Capital", correct: true },
    { text: "A permanent account that tracks total income over the life of the business", correct: false },
    { text: "An account on the balance sheet", correct: false },
    { text: "A contra-account to Sales", correct: false }
    ],
    explanation: "Income Summary is a temporary clearing account used only during the closing process. Revenues are transferred to its credit side, expenses to its debit side. The resulting balance (net income or loss) is then transferred to Capital.",
  },
  {
    id: 22,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is a journal entry (仕訳)?",
    options: [
    { text: "A record of a business transaction in debit/credit format, showing which accounts are affected and by how much", correct: true },
    { text: "A daily diary of events", correct: false },
    { text: "A list of all account balances", correct: false },
    { text: "A summary of financial performance", correct: false }
    ],
    explanation: "A journal entry (仕訳) is the first step in the accounting cycle. It records a transaction in debit/credit format: which accounts are debited, which are credited, and the amounts. Every journal entry must maintain the equality: Total Debits = Total Credits.",
  },
  {
    id: 23,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the accounting cycle?",
    options: [
    { text: "Journalizing → Posting → Trial Balance → Worksheet → Adjustments → Financial Statements → Closing", correct: true },
    { text: "Financial Statements → Adjustments → Journalizing → Posting", correct: false },
    { text: "Closing → Journalizing → Posting → Trial Balance", correct: false },
    { text: "Trial Balance → Financial Statements → Journalizing → Posting", correct: false }
    ],
    explanation: "The accounting cycle steps: (1) Identify and analyze transactions, (2) Journalize, (3) Post to ledger, (4) Prepare unadjusted trial balance, (5) Prepare worksheet, (6) Record adjusting entries, (7) Prepare adjusted trial balance, (8) Prepare financial statements, (9) Record closing entries, (10) Post-closing trial balance.",
  },
  {
    id: 24,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is a general ledger (元帳)?",
    options: [
    { text: "A book or file containing all accounts of a business, where journal entries are posted", correct: true },
    { text: "A record of only cash transactions", correct: false },
    { text: "The same as the trial balance", correct: false },
    { text: "A book used only for closing entries", correct: false }
    ],
    explanation: "The general ledger (総勘定元帳) contains all accounts used by the business. Journal entries are posted here, organized by account. Each account shows its transaction history and current balance. The general ledger is the basis for the trial balance and financial statements.",
  },
  {
    id: 25,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is a 'T-account'?",
    options: [
    { text: "A simplified visual representation of a ledger account shaped like the letter T, with debit on the left and credit on the right", correct: true },
    { text: "An account used only for tax purposes", correct: false },
    { text: "A type of temporary account", correct: false },
    { text: "An account used exclusively for trial balance preparation", correct: false }
    ],
    explanation: "A T-account is a teaching tool and quick reference format. The horizontal line divides the account name from the amounts, and the vertical line separates debit (left/左方) from credit (right/右方). It's called a 'T' because of its shape.",
  },
  {
    id: 26,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What does 'Accounts Receivable' (売掛金) represent?",
    options: [
    { text: "Amounts owed to the business by customers from credit sales", correct: true },
    { text: "Amounts the business owes to suppliers", correct: false },
    { text: "Cash that has been received but not yet recorded", correct: false },
    { text: "The total amount of all sales", correct: false }
    ],
    explanation: "Accounts Receivable (売掛金) is an asset representing money owed to the business by customers who purchased goods or services on credit. It arises from credit sales and is collected when the customer pays.",
  },
  {
    id: 27,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What does 'Accounts Payable' (買掛金) represent?",
    options: [
    { text: "Amounts the business owes to suppliers from credit purchases", correct: true },
    { text: "Amounts owed to the business by customers", correct: false },
    { text: "Cash that will be received in the future", correct: false },
    { text: "The total amount of all purchases", correct: false }
    ],
    explanation: "Accounts Payable (買掛金) is a liability representing money the business owes to suppliers for goods or services purchased on credit. It arises from credit purchases and is settled when the business pays the supplier.",
  },
  {
    id: 28,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is a 'note receivable' (受取手形)?",
    options: [
    { text: "A written promise from a debtor to pay a specific amount on a specified date", correct: true },
    { text: "A note written by the business promising to pay", correct: false },
    { text: "A verbal agreement to pay at a later date", correct: false },
    { text: "A type of revenue account", correct: false }
    ],
    explanation: "A note receivable (受取手形) is a formal, written promise (約束手形) from another party to pay a specified amount of money on a specific date. It is an asset for the holder. Notes receivable are more formal than accounts receivable.",
  },
  {
    id: 29,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is a 'note payable' (支払手形)?",
    options: [
    { text: "A written promise by the business to pay a specific amount on a specified date", correct: true },
    { text: "A note received from a customer", correct: false },
    { text: "A record of cash payments made", correct: false },
    { text: "A type of expense account", correct: false }
    ],
    explanation: "A note payable (支払手形) is a formal written promise by the business to pay a specified amount on a specific date. It is a liability. The business issues (draws) a note payable when settling an accounts payable or borrowing money.",
  },
  {
    id: 30,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the difference between a promissory note (約束手形) and a bill of exchange (為替手形)?",
    options: [
    { text: "A promissory note involves two parties (drawer and payee); a bill of exchange involves three parties (drawer, drawee, and payee)", correct: true },
    { text: "There is no difference — they are the same thing", correct: false },
    { text: "A bill of exchange is used domestically; a promissory note internationally", correct: false },
    { text: "A promissory note has no legal force", correct: false }
    ],
    explanation: "A promissory note (約束手形) has two parties: the maker/drawer (振出人) who promises to pay, and the payee (受取人) who will receive payment. A bill of exchange (為替手形) has three parties: the drawer (振出人), the drawee (支払人) who is ordered to pay, and the payee (受取人) who receives payment.",
  },
  {
    id: 31,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is a 'contra account' (控除勘定)?",
    options: [
    { text: "An account that is paired with and offsets another account to show the net value", correct: true },
    { text: "An account used only for errors", correct: false },
    { text: "An account that has the same normal balance as its paired account", correct: false },
    { text: "A temporary account used only during closing", correct: false }
    ],
    explanation: "A contra account has the opposite normal balance of its related account. Examples: Accumulated Depreciation (contra-asset, credit) offsets Equipment (asset, debit); Sales Returns (contra-revenue, debit) offsets Sales (revenue, credit).",
  },
  {
    id: 32,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is 'net book value' (帳簿価額)?",
    options: [
    { text: "The cost of an asset minus its accumulated depreciation", correct: true },
    { text: "The original purchase price of an asset", correct: false },
    { text: "The market value of an asset", correct: false },
    { text: "The selling price of an asset", correct: false }
    ],
    explanation: "Net book value (帳簿価額) = Cost of Asset - Accumulated Depreciation. It represents the remaining unexpired cost of the asset, NOT its market value. Net book value decreases each year as depreciation accumulates.",
  },
  {
    id: 33,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What are 'adjusting entries' (修正仕訳)?",
    options: [
    { text: "Journal entries made at the end of the period to update accounts for internal transactions and events", correct: true },
    { text: "Entries made to correct errors", correct: false },
    { text: "Entries made when a new account is opened", correct: false },
    { text: "Entries made only when the business closes", correct: false }
    ],
    explanation: "Adjusting entries are made at the end of the accounting period before financial statements are prepared. They allocate revenue and expenses to the correct period, following accrual basis principles. Types include: accruals, deferrals, estimates, and depreciation.",
  },
  {
    id: 34,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "Which of the following is an example of a deferral adjusting entry?",
    options: [
    { text: "Recording the portion of prepaid insurance that has expired as insurance expense", correct: true },
    { text: "Recording salaries that have been earned but not yet paid", correct: false },
    { text: "Recording depreciation on equipment", correct: false },
    { text: "Recording interest revenue that has been earned but not yet received", correct: false }
    ],
    explanation: "A deferral (繰延) involves cash paid or received before the related expense or revenue is recognized. Prepaid insurance was paid in advance; as time passes, a portion becomes expense. Accrued salaries (not yet paid) is an accrual, not a deferral.",
  },
  {
    id: 35,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "Which of the following is an example of an accrual adjusting entry?",
    options: [
    { text: "Recording interest earned but not yet received", correct: true },
    { text: "Recording the expired portion of prepaid rent", correct: false },
    { text: "Recording depreciation", correct: false },
    { text: "Recognizing revenue from unearned revenue that has now been earned", correct: false }
    ],
    explanation: "An accrual (見越) involves revenue earned or expense incurred before cash changes hands. Interest earned but not received is accrued revenue (未収収益). The expired portion of prepaid rent is a deferral adjustment.",
  },
  {
    id: 36,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the FIFO method (先入先出法)?",
    options: [
    { text: "The first units purchased are assumed to be the first units sold", correct: true },
    { text: "The last units purchased are assumed to be the first units sold", correct: false },
    { text: "An average cost is computed for all units available", correct: false },
    { text: "Units are selected randomly for cost assignment", correct: false }
    ],
    explanation: "FIFO (First-In, First-Out / 先入先出法) assumes that the earliest (oldest) inventory items purchased are sold first. The ending inventory consists of the most recently purchased items. In rising prices, FIFO produces lower COGS and higher ending inventory.",
  },
  {
    id: 37,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the moving average method (移動平均法)?",
    options: [
    { text: "A new average unit cost is calculated after each purchase by dividing total cost by total units available", correct: true },
    { text: "The average is calculated only at the end of the period", correct: false },
    { text: "Only the oldest costs are used for inventory valuation", correct: false },
    { text: "The median cost of all purchases is used", correct: false }
    ],
    explanation: "The moving average method (移動平均法) recalculates the average unit cost after each new purchase: New Average = (Previous Inventory Cost + Purchase Cost) ÷ (Previous Units + Purchased Units). This average is then used for subsequent sales until the next purchase.",
  },
  {
    id: 38,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is a 'worksheet' (精算表)?",
    options: [
    { text: "A working paper used to organize data for financial statements, showing the unadjusted trial balance, adjustments, adjusted trial balance, income statement, and balance sheet", correct: true },
    { text: "A formal financial statement submitted to the government", correct: false },
    { text: "A journal used for daily transactions", correct: false },
    { text: "A ledger account used for adjustments", correct: false }
    ],
    explanation: "The worksheet (精算表) is an internal working paper with multiple columns: Trial Balance, Adjustments, Adjusted Trial Balance, Income Statement, and Balance Sheet. It organizes all the data needed to prepare financial statements, making the process more efficient and reducing errors.",
  },
  {
    id: 39,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is a 'subsidiary ledger' (補助元帳)?",
    options: [
    { text: "A group of accounts that provides details supporting a controlling account in the general ledger", correct: true },
    { text: "A ledger that replaces the general ledger", correct: false },
    { text: "A ledger used only for temporary accounts", correct: false },
    { text: "A ledger used only at year-end", correct: false }
    ],
    explanation: "A subsidiary ledger (補助元帳) provides detailed information for a controlling account in the general ledger. Examples: Accounts Receivable subsidiary ledger (individual customer accounts), Accounts Payable subsidiary ledger (individual supplier accounts). The total must equal the controlling account balance.",
  },
  {
    id: 40,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is a 'controlling account' (統制勘定)?",
    options: [
    { text: "A general ledger account whose balance equals the total of all related subsidiary ledger account balances", correct: true },
    { text: "An account that controls cash disbursements", correct: false },
    { text: "An account used only by auditors", correct: false },
    { text: "A temporary account used during closing", correct: false }
    ],
    explanation: "A controlling account (統制勘定) in the general ledger summarizes the total of related subsidiary ledger accounts. For example, the Accounts Receivable controlling account equals the sum of all individual customer balances in the subsidiary ledger.",
  },
  {
    id: 41,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the difference between a 'sales return' (売上戻し) and a 'sales allowance' (売上値引)?",
    options: [
    { text: "A sales return involves physical return of merchandise; a sales allowance is a price reduction without return", correct: true },
    { text: "They are the same thing", correct: false },
    { text: "A sales allowance involves physical return; a sales return is a price reduction", correct: false },
    { text: "Sales returns only apply to cash sales; sales allowances to credit sales", correct: false }
    ],
    explanation: "A sales return (売上戻し) occurs when the customer physically returns merchandise. A sales allowance (売上値引) is a reduction in the selling price (e.g., for damaged goods) where the customer keeps the merchandise. Both are contra-revenue accounts.",
  },
  {
    id: 42,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the purpose of the 'cash discount' (現金割引)?",
    options: [
    { text: "To encourage early payment by offering a discount if payment is received within a specified period", correct: true },
    { text: "To give a discount for purchasing in large quantities", correct: false },
    { text: "To reduce the selling price for all customers", correct: false },
    { text: "To discount notes receivable at the bank", correct: false }
    ],
    explanation: "Cash discounts (現金割引) incentivize early payment. Terms like 2/10, n/30 mean 2% discount if paid within 10 days; otherwise the full (net) amount is due in 30 days. Cash discounts from suppliers reduce purchase cost; cash discounts to customers reduce sales revenue.",
  },
  {
    id: 43,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the difference between a 'trade discount' (仕入割戻) and a 'cash discount' (現金割引)?",
    options: [
    { text: "A trade discount is a reduction in list price for volume purchases; a cash discount is for early payment", correct: true },
    { text: "They are the same thing", correct: false },
    { text: "A cash discount applies to purchases only; a trade discount to sales only", correct: false },
    { text: "Trade discounts are recorded as revenue; cash discounts are not recorded", correct: false }
    ],
    explanation: "A trade discount (割戻/リベート) reduces the list price, usually for bulk purchases — it's applied BEFORE recording the transaction. A cash discount is for early payment — it's recorded AFTER the sale/purchase at the invoiced amount.",
  },
  {
    id: 44,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "In Japanese bookkeeping, what does '三分法' (three-division method) refer to?",
    options: [
    { text: "Using three separate accounts: Merchandise (商品), Purchases (仕入), and Sales (売上)", correct: true },
    { text: "Dividing the fiscal year into three parts", correct: false },
    { text: "Using three types of journals", correct: false },
    { text: "Having three partners in the business", correct: false }
    ],
    explanation: "The three-division method (三分法) uses three separate accounts: Merchandise/Inventory (商品) for beginning and ending inventory, Purchases (仕入) for goods acquired, and Sales (売上) for goods sold. This is the method used in Boki Level 3.",
  },
  {
    id: 45,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the 'income statement' (損益計算書)?",
    options: [
    { text: "A financial statement showing revenue, expenses, and net income or loss for a period", correct: true },
    { text: "A statement showing assets, liabilities, and equity at a point in time", correct: false },
    { text: "A statement showing cash inflows and outflows", correct: false },
    { text: "A statement showing changes in owner's equity", correct: false }
    ],
    explanation: "The income statement (損益計算書) reports the financial performance of a business over a period of time. It shows revenues earned, expenses incurred, and the resulting net income or loss. It follows the format: Revenue - Expenses = Net Income (or Loss).",
  },
  {
    id: 46,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the 'balance sheet' (貸借対照表)?",
    options: [
    { text: "A financial statement showing assets, liabilities, and owner's equity at a specific point in time", correct: true },
    { text: "A statement showing revenue and expenses", correct: false },
    { text: "A statement showing cash receipts and payments", correct: false },
    { text: "A statement showing changes in inventory", correct: false }
    ],
    explanation: "The balance sheet (貸借対照表) is a snapshot of the financial position at a specific date. It shows: Assets (what the business owns), Liabilities (what it owes to others), and Owner's Equity (the owner's residual interest). Assets = Liabilities + Equity.",
  },
  {
    id: 47,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the 'statement of owner's equity' (資本金等変動計算書)?",
    options: [
    { text: "A statement showing changes in owner's equity during the period, including investments, net income, and withdrawals", correct: true },
    { text: "A statement showing only the cash transactions of the owner", correct: false },
    { text: "A statement showing the balance sheet accounts", correct: false },
    { text: "A statement that is not required in Japanese bookkeeping", correct: false }
    ],
    explanation: "The statement of owner's equity shows: Beginning Capital + Additional Investments + Net Income - Owner's Drawings = Ending Capital. It explains how the owner's equity changed during the period. The ending capital appears on the balance sheet.",
  },
  {
    id: 48,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What does 'gross profit on sales' (売上総利益) represent?",
    options: [
    { text: "Net Sales minus Cost of Goods Sold", correct: true },
    { text: "Total Sales minus Total Expenses", correct: false },
    { text: "Total Revenue minus Operating Expenses only", correct: false },
    { text: "Cash Sales minus Credit Sales", correct: false }
    ],
    explanation: "Gross profit on sales (売上総利益) = Net Sales (純売上高) - Cost of Goods Sold (売上原価). It represents the profit from the core merchandising activity before deducting operating expenses like rent, salaries, and depreciation.",
  },
  {
    id: 49,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the 'cost of goods sold' (売上原価) formula?",
    options: [
    { text: "Beginning Inventory + Net Purchases - Ending Inventory", correct: true },
    { text: "Ending Inventory + Net Purchases - Beginning Inventory", correct: false },
    { text: "Beginning Inventory - Net Purchases + Ending Inventory", correct: false },
    { text: "Net Purchases - Ending Inventory", correct: false }
    ],
    explanation: "COGS (売上原価) = Beginning Inventory (期首商品棚卸高) + Net Purchases (純仕入高) - Ending Inventory (期末商品棚卸高). This calculates the cost of the merchandise that was actually sold during the period.",
  },
  {
    id: 50,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is 'Net Purchases' (純仕入高)?",
    options: [
    { text: "Gross Purchases minus Purchase Returns minus Purchase Discounts plus Transportation-in", correct: true },
    { text: "Gross Purchases only", correct: false },
    { text: "Gross Purchases plus Purchase Returns", correct: false },
    { text: "Gross Purchases minus Sales Returns", correct: false }
    ],
    explanation: "Net Purchases (純仕入高) = Gross Purchases (仕入) - Purchase Returns (仕入戻し) - Purchase Discounts (仕入割引) + Freight-in/Transportation-in (送料). It represents the actual net cost of merchandise acquired during the period.",
  },
  {
    id: 51,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "Which of the following is classified as a selling expense (販売費)?",
    options: [
    { text: "Delivery expense (支払運賃)", correct: true },
    { text: "Office rent (支払地代家賃)", correct: false },
    { text: "Depreciation on office equipment (減価償却費)", correct: false },
    { text: "Office supplies (消耗品費)", correct: false }
    ],
    explanation: "Selling expenses (販売費) are directly related to sales activities: delivery, advertising, sales salaries, etc. Office rent, office equipment depreciation, and office supplies are administrative expenses (一般管理費).",
  },
  {
    id: 52,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "Which of the following is classified as an administrative expense (一般管理費)?",
    options: [
    { text: "Office supplies expense (消耗品費)", correct: true },
    { text: "Advertising expense (広告宣伝費)", correct: false },
    { text: "Delivery expense (支払運賃)", correct: false },
    { text: "Sales commissions (支払手数料)", correct: false }
    ],
    explanation: "Administrative expenses (一般管理費) support the general operations of the business: office supplies, office salaries, insurance, depreciation on office equipment, etc. Advertising, delivery, and sales commissions are selling expenses (販売費).",
  },
  {
    id: 53,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is 'discounting a note receivable' (手形割引)?",
    options: [
    { text: "Selling a note receivable to a bank before its maturity date, receiving cash minus a discount fee", correct: true },
    { text: "Giving a customer a discount for paying with a note", correct: false },
    { text: "Canceling a note receivable", correct: false },
    { text: "Recording a note as a loss", correct: false }
    ],
    explanation: "Discounting a note receivable (手形割引) means transferring it to a bank before maturity for cash. The bank deducts interest (discount fee) and pays the present value. If the maker dishonors the note, the endorser may be liable.",
  },
  {
    id: 54,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "When a discounted note receivable is dishonored (不渡り), who is ultimately responsible for paying?",
    options: [
    { text: "The endorser (the business that discounted the note) may be liable to the bank", correct: true },
    { text: "Only the original maker of the note is liable", correct: false },
    { text: "The bank absorbs the loss", correct: false },
    { text: "No one is responsible — the note is simply voided", correct: false }
    ],
    explanation: "When a discounted note is dishonored, the bank can demand payment from the endorser (裏書人) — the business that transferred the note. The endorser then has a claim against the original maker. The endorser records the note as an account receivable from the maker.",
  },
  {
    id: 55,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is a 'special journal' (特殊仕訳帳)?",
    options: [
    { text: "A journal designed to record a specific type of recurring transaction, such as sales, purchases, or cash receipts", correct: true },
    { text: "A journal used only for unusual transactions", correct: false },
    { text: "The same as the general journal", correct: false },
    { text: "A journal used only during closing", correct: false }
    ],
    explanation: "Special journals (特殊仕訳帳) are designed for high-volume, repetitive transactions. Common special journals: Sales journal, Purchase journal, Cash receipts journal, Cash payments journal. This improves efficiency by reducing individual postings.",
  },
  {
    id: 56,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the 'general journal' (普通仕訳帳)?",
    options: [
    { text: "The journal used for all transactions that do not fit into special journals, including adjusting and closing entries", correct: true },
    { text: "The only journal a business needs", correct: false },
    { text: "A journal used only for cash transactions", correct: false },
    { text: "A journal used only at the end of the year", correct: false }
    ],
    explanation: "The general journal (普通仕訳帳) handles all transactions not recorded in special journals: adjusting entries, closing entries, error corrections, purchase returns, sales returns, and other non-routine transactions.",
  },
  {
    id: 57,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What does ' Liquidity' (流動性) mean in the context of the balance sheet?",
    options: [
    { text: "How quickly an asset can be converted to cash", correct: true },
    { text: "The total value of all assets", correct: false },
    { text: "The amount of profit earned", correct: false },
    { text: "The total amount of debt", correct: false }
    ],
    explanation: "Liquidity (流動性) refers to how quickly an asset can be converted to cash without significant loss of value. On the balance sheet, assets and liabilities are typically listed in order of liquidity — current (most liquid) first, then non-current.",
  },
  {
    id: 58,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is a 'current asset' (流動資産)?",
    options: [
    { text: "An asset expected to be converted to cash, sold, or consumed within one year", correct: true },
    { text: "An asset that will be held for more than one year", correct: false },
    { text: "Only cash and cash equivalents", correct: false },
    { text: "An intangible asset", correct: false }
    ],
    explanation: "Current assets (流動資産) include: Cash, Accounts Receivable, Notes Receivable (due within 1 year), Merchandise Inventory, Prepaid Expenses, etc. They are expected to be realized within one year or the normal operating cycle.",
  },
  {
    id: 59,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is a 'fixed asset' (固定資産)?",
    options: [
    { text: "A long-term asset expected to provide benefits for more than one year", correct: true },
    { text: "An asset that cannot be sold", correct: false },
    { text: "Only land and buildings", correct: false },
    { text: "An asset with no useful life", correct: false }
    ],
    explanation: "Fixed assets (固定資産) are long-term assets: tangible (有形固定資産) like land, buildings, equipment, vehicles; and intangible (無形固定資産) like patents, trademarks. They provide benefits over multiple accounting periods.",
  },
  {
    id: 60,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is a 'current liability' (流動負債)?",
    options: [
    { text: "An obligation expected to be settled within one year", correct: true },
    { text: "A long-term debt due in more than one year", correct: false },
    { text: "Only amounts owed to employees", correct: false },
    { text: "An obligation with no due date", correct: false }
    ],
    explanation: "Current liabilities (流動負債) include: Accounts Payable, Notes Payable (due within 1 year), Borrowings (short-term), Salaries Payable, Unearned Revenue, etc. They are obligations expected to be settled within one year.",
  },
  {
    id: 61,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "Land is NOT depreciated because:",
    options: [
    { text: "Land has an unlimited useful life and does not decline in usefulness", correct: true },
    { text: "Land is not owned by the business", correct: false },
    { text: "Land is too expensive to depreciate", correct: false },
    { text: "Land is classified as a current asset", correct: false }
    ],
    explanation: "Land has an indefinite useful life — it does not wear out, become obsolete, or get used up. Therefore, no depreciation is recorded for land. Buildings and other structures ON the land are depreciated separately.",
  },
  {
    id: 62,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the 'matching principle' (費用収益対応の原則)?",
    options: [
    { text: "Expenses should be recognized in the same period as the revenues they help generate", correct: true },
    { text: "All expenses should be matched against cash payments", correct: false },
    { text: "Revenues should be recorded only when cash is received", correct: false },
    { text: "Debits should equal credits in every entry", correct: false }
    ],
    explanation: "The matching principle requires that expenses be recognized in the same period as the related revenues. This is why we have adjusting entries for accruals and deferrals — to ensure expenses are matched with the revenues they help produce.",
  },
  {
    id: 63,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is an 'unearned revenue' (前受収益)?",
    options: [
    { text: "Cash received in advance for goods or services not yet delivered, recorded as a liability", correct: true },
    { text: "Revenue that has been earned but not yet received", correct: false },
    { text: "Revenue that was recorded incorrectly", correct: false },
    { text: "A type of expense", correct: false }
    ],
    explanation: "Unearned revenue (前受収益) is a liability — the business has received cash but has not yet earned it. As the goods or services are provided, the liability decreases and revenue is recognized. Example: prepaid magazine subscriptions.",
  },
  {
    id: 64,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is an 'accrued expense' (未払費用)?",
    options: [
    { text: "An expense that has been incurred but not yet paid or recorded", correct: true },
    { text: "An expense paid in advance", correct: false },
    { text: "A revenue that has been earned but not received", correct: false },
    { text: "An expense that has been paid but not yet recorded", correct: false }
    ],
    explanation: "Accrued expenses (未払費用) are expenses incurred in the current period but not yet paid. Examples: unpaid salaries, unpaid interest, unpaid utilities. The adjusting entry debits the expense and credits a liability.",
  },
  {
    id: 65,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is an 'accrued revenue' (未収収益)?",
    options: [
    { text: "Revenue that has been earned but not yet received in cash or recorded", correct: true },
    { text: "Revenue received in advance of being earned", correct: false },
    { text: "An expense incurred but not yet paid", correct: false },
    { text: "Cash received from a loan", correct: false }
    ],
    explanation: "Accrued revenue (未収収益) is revenue earned but not yet received. Examples: interest earned on a note but not yet collected, rent earned but not yet received. The adjusting entry debits an asset (receivable) and credits the revenue.",
  },
  {
    id: 66,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the 'business entity principle' (企業体の原則)?",
    options: [
    { text: "Business transactions are separate from the personal transactions of the owner", correct: true },
    { text: "All businesses must be corporations", correct: false },
    { text: "The owner and business are the same legal entity", correct: false },
    { text: "Only cash transactions of the business should be recorded", correct: false }
    ],
    explanation: "The business entity principle requires that business transactions be accounted for separately from the owner's personal transactions. The business is treated as a distinct accounting entity, even for sole proprietorships.",
  },
  {
    id: 67,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the 'going concern assumption' (継続企業の前提)?",
    options: [
    { text: "The assumption that the business will continue to operate indefinitely, not liquidate in the near future", correct: true },
    { text: "The business will definitely close within one year", correct: false },
    { text: "The business is concerned about its competitors", correct: false },
    { text: "The business must always be growing", correct: false }
    ],
    explanation: "The going concern assumption assumes the business will continue operating in the foreseeable future. This justifies using depreciation (spreading cost over useful life) rather than recording assets at liquidation value. It is fundamental to accrual accounting.",
  },
  {
    id: 68,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "In the Boki Level 3 exam, the periodic inventory system is used. What does this mean for recording merchandise purchases?",
    options: [
    { text: "Purchases are recorded in the Purchases account; inventory is not updated until the physical count at period-end", correct: true },
    { text: "Every purchase and sale immediately updates the Merchandise Inventory account", correct: false },
    { text: "No inventory records are kept at all", correct: false },
    { text: "Only the beginning inventory is recorded", correct: false }
    ],
    explanation: "Under the periodic system (Boki Level 3 standard), merchandise purchases go to the Purchases (仕入) account. The Merchandise (商品) account shows only beginning inventory. Ending inventory is determined by physical count at period-end, and COGS is calculated using the formula.",
  },
  {
    id: 69,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the entry to record beginning inventory in the closing process under the periodic system?",
    options: [
    { text: "(Debit) Income Summary / (Credit) Merchandise (for beginning inventory amount)", correct: true },
    { text: "(Debit) Merchandise / (Credit) Income Summary", correct: false },
    { text: "(Debit) Purchases / (Credit) Merchandise", correct: false },
    { text: "No entry is needed for beginning inventory", correct: false }
    ],
    explanation: "Under the periodic system, the closing process includes: (1) Debit Income Summary / Credit Merchandise (to close beginning inventory), (2) Debit Merchandise / Credit Income Summary (to record ending inventory), along with closing revenue and expense accounts.",
  },
  {
    id: 70,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the entry to record ending inventory in the closing process under the periodic system?",
    options: [
    { text: "(Debit) Merchandise / (Credit) Income Summary (for ending inventory amount)", correct: true },
    { text: "(Debit) Income Summary / (Credit) Merchandise", correct: false },
    { text: "(Debit) Purchases / (Credit) Merchandise", correct: false },
    { text: "No entry is needed for ending inventory", correct: false }
    ],
    explanation: "The ending inventory is brought onto the books by: Debit Merchandise (asset increases to ending inventory amount) / Credit Income Summary. Combined with the beginning inventory entry, the net effect in Income Summary is: (Ending - Beginning), which helps calculate COGS.",
  },
  {
    id: 71,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is 'endorsement of a note' (手形の裏書)?",
    options: [
    { text: "Transferring a note receivable to another party by signing the back of the note", correct: true },
    { text: "Creating a new note receivable", correct: false },
    { text: "Canceling a note payable", correct: false },
    { text: "Recording interest on a note", correct: false }
    ],
    explanation: "Endorsement (裏書) transfers a note receivable to another party. The endorser signs the back of the note, making it payable to the new holder. Common uses: paying a supplier with a note received from a customer (手形の裏書譲渡).",
  },
  {
    id: 72,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is the effect of recording depreciation on the accounting equation?",
    options: [
    { text: "Assets decrease and Equity decreases (through reduced retained earnings)", correct: true },
    { text: "Assets decrease and Liabilities increase", correct: false },
    { text: "Assets increase and Equity increases", correct: false },
    { text: "No effect — only accounts change", correct: false }
    ],
    explanation: "Depreciation reduces net assets (through Accumulated Depreciation, a contra-asset) and reduces equity (through the expense reducing net income, which reduces retained earnings). Both total assets and total equity decrease, keeping the equation in balance.",
  },
  {
    id: 73,
    category: 'knowledge',
    categoryLabel: '簿記の基礎',
    question: "What is a 'post-closing trial balance' (繰越試算表)?",
    options: [
    { text: "A trial balance prepared after closing entries to verify that only permanent accounts have balances and debits equal credits", correct: true },
    { text: "A trial balance prepared before any entries are made", correct: false },
    { text: "A trial balance that includes all temporary accounts", correct: false },
    { text: "A trial balance used only for tax purposes", correct: false }
    ],
    explanation: "The post-closing trial balance (繰越試算表) is the last step in the accounting cycle. It verifies that: (1) All temporary accounts have zero balances, (2) Only permanent accounts remain, (3) Total debits still equal total credits. It serves as the starting point for the next period.",
  },
];
