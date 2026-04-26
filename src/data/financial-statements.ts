import type { Question } from '../core/types';

export const questions: Question[] = [
  {
    id: 1,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "In the income statement, where does Sales appear?",
    options: [
    { text: "As revenue (credit side)", correct: true },
    { text: "As an expense (debit side)", correct: false },
    { text: "In the balance sheet", correct: false },
    { text: "As a deduction from purchases", correct: false }
    ],
    explanation: "Sales (売上) is a revenue account and appears as revenue in the income statement (損益計算書). Revenue is listed first, then expenses are deducted to arrive at net income. Sales represents the total revenue from merchandise sold during the period.",
  },
  {
    id: 2,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "What is the formula for calculating Gross Profit (売上総利益)?",
    options: [
    { text: "Net Sales - Cost of Goods Sold", correct: true },
    { text: "Net Sales - Total Expenses", correct: false },
    { text: "Total Revenue - Total Liabilities", correct: false },
    { text: "Cost of Goods Sold - Net Sales", correct: false }
    ],
    explanation: "Gross Profit (売上総利益) = Net Sales (純売上高) - Cost of Goods Sold (売上原価). It represents the profit before deducting operating expenses like rent, salaries, and depreciation. This is a key measure of merchandising profitability.",
  },
  {
    id: 3,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "Net Sales is 1,000,000 yen, Cost of Goods Sold is 600,000 yen, and Operating Expenses are 250,000 yen. What is the Net Income?",
    options: [
    { text: "150,000 yen", correct: true },
    { text: "400,000 yen", correct: false },
    { text: "750,000 yen", correct: false },
    { text: "350,000 yen", correct: false }
    ],
    explanation: "Gross Profit = 1,000,000 - 600,000 = 400,000 yen. Net Income = Gross Profit - Operating Expenses = 400,000 - 250,000 = 150,000 yen. This is the bottom line of the income statement.",
  },
  {
    id: 4,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "On which financial statement does Accumulated Depreciation appear?",
    options: [
    { text: "Balance Sheet (as a deduction from the related asset)", correct: true },
    { text: "Income Statement (as an expense)", correct: false },
    { text: "Statement of Owner's Equity only", correct: false },
    { text: "It does not appear on any financial statement", correct: false }
    ],
    explanation: "Accumulated Depreciation (減価償却累計額) appears on the Balance Sheet (貸借対照表) as a contra-asset, deducted from the related asset's cost to show net book value. The depreciation expense itself appears on the income statement.",
  },
  {
    id: 5,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "In the balance sheet, Accounts Payable appears under:",
    options: [
    { text: "Liabilities", correct: true },
    { text: "Assets", correct: false },
    { text: "Owner's Equity", correct: false },
    { text: "Revenue", correct: false }
    ],
    explanation: "Accounts Payable (買掛金) is a liability — amounts owed to suppliers for goods purchased on credit. On the balance sheet, liabilities are listed after assets and before owner's equity.",
  },
  {
    id: 6,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "The basic accounting equation shown on the balance sheet is:",
    options: [
    { text: "Assets = Liabilities + Owner's Equity", correct: true },
    { text: "Assets = Liabilities - Owner's Equity", correct: false },
    { text: "Assets + Liabilities = Owner's Equity", correct: false },
    { text: "Revenue - Expenses = Owner's Equity", correct: false }
    ],
    explanation: "Assets = Liabilities + Owner's Equity (資産 = 負債 + 資本) is the fundamental accounting equation. It must always hold true. The balance sheet is a formal presentation of this equation, showing what the business owns and how it is financed.",
  },
  {
    id: 7,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "In the balance sheet format, which of the following is the correct order of presentation?",
    options: [
    { text: "Assets, Liabilities, Owner's Equity", correct: true },
    { text: "Revenue, Expenses, Net Income", correct: false },
    { text: "Liabilities, Assets, Owner's Equity", correct: false },
    { text: "Owner's Equity, Liabilities, Assets", correct: false }
    ],
    explanation: "The balance sheet (貸借対照表) presents: Assets (資産) first, then Liabilities (負債), then Owner's Equity (資本). In Japan, it's common to use a report format where Liabilities and Equity are shown below Assets, demonstrating that they total to the same amount.",
  },
  {
    id: 8,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "Cost of Goods Sold is calculated as 400,000 yen. Beginning inventory was 100,000 yen, net purchases were 450,000 yen, and purchase returns were 50,000 yen. What is the ending inventory?",
    options: [
    { text: "100,000 yen", correct: true },
    { text: "50,000 yen", correct: false },
    { text: "400,000 yen", correct: false },
    { text: "0 yen", correct: false }
    ],
    explanation: "COGS = Beginning Inventory + Net Purchases - Ending Inventory. 400,000 = 100,000 + (450,000 - 50,000) - Ending Inventory. 400,000 = 100,000 + 400,000 - Ending Inventory. Ending Inventory = 100,000 yen.",
  },
  {
    id: 9,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "In the income statement, Purchase Returns (仕入戻し) and Purchase Discounts (仕入割引) are shown as:",
    options: [
    { text: "Deductions from Purchases to arrive at Net Purchases", correct: true },
    { text: "Additions to Purchases", correct: false },
    { text: "Operating expenses", correct: false },
    { text: "Revenue items", correct: false }
    ],
    explanation: "Purchase Returns and Purchase Discounts are contra-purchase accounts. They reduce the total Purchases to arrive at Net Purchases: Net Purchases = Purchases - Purchase Returns - Purchase Discounts. This gives a more accurate cost of merchandise acquired.",
  },
  {
    id: 10,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "In the income statement, Sales Returns (売上戻し) and Sales Discounts (売上割引) are shown as:",
    options: [
    { text: "Deductions from Gross Sales to arrive at Net Sales", correct: true },
    { text: "Operating expenses", correct: false },
    { text: "Additions to Gross Sales", correct: false },
    { text: "Liability items on the balance sheet", correct: false }
    ],
    explanation: "Sales Returns and Sales Discounts are contra-revenue accounts. They reduce Gross Sales to Net Sales: Net Sales = Gross Sales - Sales Returns - Sales Discounts. Net Sales is the starting point for the income statement.",
  },
  {
    id: 11,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "The balance sheet shows Equipment at 500,000 yen and Accumulated Depreciation—Equipment at 150,000 yen. What is the net book value of the equipment?",
    options: [
    { text: "350,000 yen", correct: true },
    { text: "500,000 yen", correct: false },
    { text: "650,000 yen", correct: false },
    { text: "150,000 yen", correct: false }
    ],
    explanation: "Net book value (帳簿価額) = Cost - Accumulated Depreciation = 500,000 - 150,000 = 350,000 yen. This represents the remaining undepreciated cost of the equipment, not its market value.",
  },
  {
    id: 12,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "Where does Prepaid Insurance appear on the financial statements?",
    options: [
    { text: "Balance Sheet — Current Assets", correct: true },
    { text: "Income Statement — Expenses", correct: false },
    { text: "Balance Sheet — Liabilities", correct: false },
    { text: "It is not shown on any statement", correct: false }
    ],
    explanation: "Prepaid Insurance (前払保険料) is a current asset because the business has paid for future insurance coverage. It appears on the balance sheet. The portion that has expired during the period appears as Insurance Expense on the income statement.",
  },
  {
    id: 13,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "Where does Salaries Payable (未払給料) appear on the financial statements?",
    options: [
    { text: "Balance Sheet — Current Liabilities", correct: true },
    { text: "Income Statement — Expenses", correct: false },
    { text: "Balance Sheet — Current Assets", correct: false },
    { text: "Statement of Owner's Equity", correct: false }
    ],
    explanation: "Salaries Payable is a liability — salaries that have been earned by employees but not yet paid. It appears under Current Liabilities on the balance sheet. The corresponding expense appears on the income statement.",
  },
  {
    id: 14,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "Gross Sales are 800,000 yen, Sales Returns are 30,000 yen, and Sales Discounts are 20,000 yen. What is Net Sales?",
    options: [
    { text: "750,000 yen", correct: true },
    { text: "770,000 yen", correct: false },
    { text: "780,000 yen", correct: false },
    { text: "850,000 yen", correct: false }
    ],
    explanation: "Net Sales = Gross Sales - Sales Returns - Sales Discounts = 800,000 - 30,000 - 20,000 = 750,000 yen. Net Sales represents the actual revenue earned from sales after accounting for returns and discounts.",
  },
  {
    id: 15,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "In the statement of owner's equity, the beginning capital is 500,000 yen, net income is 200,000 yen, and owner's drawings are 50,000 yen. What is the ending capital?",
    options: [
    { text: "650,000 yen", correct: true },
    { text: "700,000 yen", correct: false },
    { text: "550,000 yen", correct: false },
    { text: "350,000 yen", correct: false }
    ],
    explanation: "Ending Capital = Beginning Capital + Net Income - Owner's Drawings = 500,000 + 200,000 - 50,000 = 650,000 yen. Net income increases equity, while drawings decrease it.",
  },
  {
    id: 16,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "Which of the following is classified as a current asset on the balance sheet?",
    options: [
    { text: "Accounts Receivable", correct: true },
    { text: "Equipment", correct: false },
    { text: "Notes Payable", correct: false },
    { text: "Capital", correct: false }
    ],
    explanation: "Accounts Receivable (売掛金) is a current asset — expected to be collected within one year. Equipment is a non-current (fixed) asset. Notes Payable is a liability. Capital is owner's equity.",
  },
  {
    id: 17,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "Which of the following is classified as a non-current (fixed) asset?",
    options: [
    { text: "Buildings", correct: true },
    { text: "Cash", correct: false },
    { text: "Accounts Payable", correct: false },
    { text: "Prepaid Rent", correct: false }
    ],
    explanation: "Buildings (建物) are non-current (固定) assets — they provide benefit over many years. Cash and Prepaid Rent are current assets. Accounts Payable is a current liability.",
  },
  {
    id: 18,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "The income statement shows: Net Sales 900,000 yen, Cost of Goods Sold 540,000 yen, Selling Expenses 180,000 yen, Administrative Expenses 120,000 yen. What is the operating income?",
    options: [
    { text: "60,000 yen", correct: true },
    { text: "360,000 yen", correct: false },
    { text: "180,000 yen", correct: false },
    { text: "240,000 yen", correct: false }
    ],
    explanation: "Gross Profit = 900,000 - 540,000 = 360,000 yen. Operating Income = Gross Profit - Total Operating Expenses = 360,000 - (180,000 + 120,000) = 360,000 - 300,000 = 60,000 yen.",
  },
  {
    id: 19,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "On the balance sheet, Notes Receivable is classified as:",
    options: [
    { text: "Current Asset (if due within one year)", correct: true },
    { text: "Current Liability", correct: false },
    { text: "Owner's Equity", correct: false },
    { text: "Expense", correct: false }
    ],
    explanation: "Notes Receivable (受取手形) is an asset representing promissory notes owed to the business. If the note matures within one year, it's a current asset. Longer-term notes may be classified as non-current assets.",
  },
  {
    id: 20,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "Merchandise Inventory (期末商品棚卸高) appears on:",
    options: [
    { text: "Balance Sheet — Current Assets", correct: true },
    { text: "Income Statement — as revenue", correct: false },
    { text: "Income Statement — as an expense", correct: false },
    { text: "Statement of Owner's Equity", correct: false }
    ],
    explanation: "Ending Merchandise Inventory is an asset — merchandise held for sale that has not yet been sold. It appears on the balance sheet as a current asset. It is also used in calculating Cost of Goods Sold on the income statement.",
  },
  {
    id: 21,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "Beginning inventory is 150,000 yen, purchases are 600,000 yen, purchase returns are 20,000 yen, and ending inventory is 130,000 yen. What is the Cost of Goods Sold?",
    options: [
    { text: "600,000 yen", correct: true },
    { text: "580,000 yen", correct: false },
    { text: "620,000 yen", correct: false },
    { text: "750,000 yen", correct: false }
    ],
    explanation: "COGS = Beginning Inventory + Net Purchases - Ending Inventory = 150,000 + (600,000 - 20,000) - 130,000 = 150,000 + 580,000 - 130,000 = 600,000 yen.",
  },
  {
    id: 22,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "In the income statement format under the classification system, Selling Expenses (販売費) include:",
    options: [
    { text: "Advertising expense, delivery expense, sales salaries", correct: true },
    { text: "Rent expense, insurance expense, depreciation", correct: false },
    { text: "Interest expense, interest income", correct: false },
    { text: "Purchases, purchase returns", correct: false }
    ],
    explanation: "Selling Expenses (販売費) are costs directly related to selling activities: advertising, delivery, sales staff salaries, etc. Administrative Expenses (一般管理費) include rent, insurance, office salaries, and general depreciation. Interest is a non-operating item.",
  },
  {
    id: 23,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "Which of the following accounts is closed to Income Summary at the end of the period?",
    options: [
    { text: "Sales Revenue", correct: true },
    { text: "Cash", correct: false },
    { text: "Accounts Payable", correct: false },
    { text: "Capital", correct: false }
    ],
    explanation: "Temporary (nominal) accounts — revenues and expenses — are closed to Income Summary (損益集合勘定) at period-end. Sales Revenue is a temporary account. Cash, Accounts Payable, and Capital are permanent (real) accounts that are NOT closed.",
  },
  {
    id: 24,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "What is the closing entry for Sales Revenue of 800,000 yen?",
    options: [
    { text: "(Debit) Sales 800,000 / (Credit) Income Summary 800,000", correct: true },
    { text: "(Debit) Income Summary 800,000 / (Credit) Sales 800,000", correct: false },
    { text: "(Debit) Sales 800,000 / (Credit) Capital 800,000", correct: false },
    { text: "(Debit) Sales 800,000 / (Credit) Cash 800,000", correct: false }
    ],
    explanation: "To close Sales Revenue, debit Sales (to reduce it to zero) and credit Income Summary (to transfer revenue). After closing, the Sales account has a zero balance. Income Summary now holds all revenue for the period.",
  },
  {
    id: 25,
    category: 'financial-statements',
    categoryLabel: '財務諸表',
    question: "What is the closing entry for total expenses of 600,000 yen?",
    options: [
    { text: "(Debit) Income Summary 600,000 / (Credit) Each Expense Account 600,000 total", correct: true },
    { text: "(Debit) Each Expense Account 600,000 total / (Credit) Income Summary 600,000", correct: false },
    { text: "(Debit) Capital 600,000 / (Credit) Each Expense Account 600,000 total", correct: false },
    { text: "No closing entry is needed for expenses", correct: false }
    ],
    explanation: "To close expenses, debit Income Summary (transferring expenses out) and credit each individual expense account (reducing each to zero). After closing, all expense accounts have zero balances.",
  },
];
