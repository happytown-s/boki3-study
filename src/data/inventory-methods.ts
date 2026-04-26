import type { Question } from '../core/types';

export const questions: Question[] = [
  {
    id: 1,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "Using the FIFO method, calculate the cost of ending inventory. Purchases: April 1 — 100 units @ 500 yen, April 10 — 200 units @ 600 yen, April 20 — 100 units @ 700 yen. Sales: 250 units sold.",
    options: [
    { text: "200,000 yen (100 units @ 600 yen + 100 units @ 700 yen is wrong; correct: 150 units remain = 100 @ 700 + 50 @ 600 = 100,000 yen)... Let me recalculate: 150 units remain. FIFO sells oldest first. First 100 @ 500 + 150 @ 600 = 250 sold. Remaining: 50 @ 600 + 100 @ 700 = 100,000 yen", correct: false },
    { text: "100,000 yen", correct: true },
    { text: "130,000 yen", correct: false },
    { text: "150,000 yen", correct: false }
    ],
    explanation: "FIFO (先入先出法): Sell oldest units first. 250 units sold = 100 units @ 500 + 150 units @ 600. Remaining 150 units = 50 units @ 600 + 100 units @ 700 = 30,000 + 70,000 = 100,000 yen. The ending inventory reflects the most recent purchase costs.",
  },
  {
    id: 2,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "Using the FIFO method with the same data, what is the Cost of Goods Sold? Purchases: April 1 — 100 units @ 500 yen, April 10 — 200 units @ 600 yen, April 20 — 100 units @ 700 yen. Sales: 250 units.",
    options: [
    { text: "140,000 yen", correct: true },
    { text: "150,000 yen", correct: false },
    { text: "130,000 yen", correct: false },
    { text: "160,000 yen", correct: false }
    ],
    explanation: "FIFO COGS: 100 units @ 500 + 150 units @ 600 = 50,000 + 90,000 = 140,000 yen. Total available = 50,000 + 120,000 + 70,000 = 240,000 yen. Ending inventory = 240,000 - 140,000 = 100,000 yen (matches previous question).",
  },
  {
    id: 3,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "A company uses the moving average method. Beginning inventory: 100 units @ 400 yen. April 5: Purchased 100 units @ 500 yen. April 10: Sold 120 units. What is the cost of goods sold?",
    options: [
    { text: "54,000 yen", correct: true },
    { text: "48,000 yen", correct: false },
    { text: "60,000 yen", correct: false },
    { text: "50,000 yen", correct: false }
    ],
    explanation: "Moving average (移動平均法): After purchase on April 5: Total units = 100 + 100 = 200. Total cost = 40,000 + 50,000 = 90,000 yen. Average unit cost = 90,000 ÷ 200 = 450 yen. COGS for 120 units = 120 × 450 = 54,000 yen.",
  },
  {
    id: 4,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "Continuing from the previous question, what is the ending inventory after selling 120 units using the moving average method?",
    options: [
    { text: "36,000 yen (80 units × 450 yen)", correct: true },
    { text: "40,000 yen", correct: false },
    { text: "32,000 yen", correct: false },
    { text: "45,000 yen", correct: false }
    ],
    explanation: "After selling 120 units: Remaining = 200 - 120 = 80 units. At the moving average cost of 450 yen per unit: 80 × 450 = 36,000 yen. The average cost per unit doesn't change until the next purchase.",
  },
  {
    id: 5,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "When prices are rising, which inventory method results in the highest Cost of Goods Sold?",
    options: [
    { text: "Neither — in rising prices, FIFO gives the LOWEST COGS and moving average gives a middle value", correct: true },
    { text: "FIFO", correct: false },
    { text: "Moving Average", correct: false },
    { text: "Both give the same COGS regardless of price direction", correct: false }
    ],
    explanation: "In a period of rising prices, FIFO (which assigns the oldest, lowest costs to COGS) produces the LOWEST COGS and HIGHEST ending inventory. Moving average produces a middle value. A method like LIFO (not tested in Boki Level 3) would give the highest COGS. Between FIFO and moving average, neither gives the highest COGS.",
  },
  {
    id: 6,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "When prices are rising, which inventory method results in the lowest ending inventory value?",
    options: [
    { text: "A method that assigns the oldest costs to ending inventory", correct: false },
    { text: "Moving average method (compared to FIFO)", correct: true },
    { text: "FIFO method", correct: false },
    { text: "Both methods produce the same ending inventory", correct: false }
    ],
    explanation: "In rising prices, FIFO produces the highest ending inventory (latest costs assigned to what remains). Moving average produces a middle value, which is lower than FIFO's ending inventory. The difference reflects the timing of cost assignment.",
  },
  {
    id: 7,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "A company discovers that the trial balance has a 5,000 yen error: the debit total exceeds the credit total. If an expense of 5,000 yen was recorded as a debit but the corresponding credit was not posted, what type of error is this?",
    options: [
    { text: "One-sided posting error", correct: true },
    { text: "Transposition error", correct: false },
    { text: "Slide error", correct: false },
    { text: "Compensating error", correct: false }
    ],
    explanation: "A one-sided posting error (片側記入ミス) occurs when only one side of a journal entry is posted to the ledger. This creates an imbalance in the trial balance equal to the missing amount.",
  },
  {
    id: 8,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "The trial balance debit total is 3,000,000 yen and credit total is 2,997,000 yen. The difference is 3,000 yen. If a transposition error occurred, which pair of numbers could have been transposed?",
    options: [
    { text: "54 written as 45 (difference of 9, but 3,000 ÷ 9 = 333... not a simple transposition)", correct: false },
    { text: "Any transposition where the difference is divisible by 9; since 3,000 ÷ 9 = 333.33, it's NOT divisible by 9, so it's NOT a transposition error", correct: true },
    { text: "300 written as 030", correct: false },
    { text: "300 written as 003", correct: false }
    ],
    explanation: "3,000 ÷ 9 = 333.33... which is NOT an integer. Transposition errors always produce differences divisible by 9. Since 3,000 is not divisible by 9, this is NOT a transposition error. The cause must be something else (e.g., one-sided posting, wrong amount).",
  },
  {
    id: 9,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "A trial balance has a difference of 900 yen between debit and credit totals. This difference IS divisible by 9. What type of error does this suggest?",
    options: [
    { text: "A possible transposition or slide error", correct: true },
    { text: "A completely omitted journal entry", correct: false },
    { text: "A compensating error", correct: false },
    { text: "An error of principle", correct: false }
    ],
    explanation: "900 ÷ 9 = 100. Since the difference is divisible by 9, a transposition error (e.g., 1,000 written as 100) or slide error (e.g., 100 written as 1,000) is possible. Further investigation is needed to pinpoint the exact error.",
  },
  {
    id: 10,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "Using FIFO: Beginning inventory 50 units @ 200 yen. Purchases: Jan 15 — 100 units @ 250 yen, Jan 25 — 50 units @ 300 yen. Sales: 120 units. What is the ending inventory?",
    options: [
    { text: "20,000 yen", correct: false },
    { text: "80 units remain: 30 @ 250 + 50 @ 300 = 7,500 + 15,000 = 22,500 yen", correct: true },
    { text: "15,000 yen", correct: false },
    { text: "30,000 yen", correct: false }
    ],
    explanation: "FIFO: Sell oldest first. 120 units sold = 50 @ 200 + 70 @ 250. Remaining = 30 @ 250 + 50 @ 300 = 7,500 + 15,000 = 22,500 yen. The ending inventory consists of the most recently purchased units.",
  },
  {
    id: 11,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "A cash discount of 2% is offered for payment within 10 days (terms: 2/10, n/30). An invoice of 500,000 yen is paid within the discount period. What is the actual payment amount?",
    options: [
    { text: "490,000 yen", correct: true },
    { text: "500,000 yen", correct: false },
    { text: "480,000 yen", correct: false },
    { text: "510,000 yen", correct: false }
    ],
    explanation: "Cash discount = 500,000 × 2% = 10,000 yen. Payment = 500,000 - 10,000 = 490,000 yen. Terms 2/10, n/30 mean: 2% discount if paid within 10 days; net amount due in 30 days.",
  },
  {
    id: 12,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "Terms 3/10, n/30 on a 400,000 yen invoice. If the customer pays on day 15 (after the discount period), how much do they pay?",
    options: [
    { text: "400,000 yen (full invoice amount, no discount)", correct: true },
    { text: "388,000 yen", correct: false },
    { text: "412,000 yen", correct: false },
    { text: "396,000 yen", correct: false }
    ],
    explanation: "Payment on day 15 is after the 10-day discount period. The full invoice amount of 400,000 yen must be paid. No cash discount applies. The discount is only available within the stated period (2/10 means within 10 days).",
  },
  {
    id: 13,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "Merchandise sold for 100,000 yen is returned by the customer. The merchandise had originally been purchased for 70,000 yen. What accounts are affected by the return?",
    options: [
    { text: "Sales Returns (debit) and Accounts Receivable (credit) for 100,000 yen", correct: true },
    { text: "Purchases (debit) and Accounts Payable (credit) for 70,000 yen", correct: false },
    { text: "Only the merchandise inventory is affected", correct: false },
    { text: "No entry is needed for a sales return", correct: false }
    ],
    explanation: "A sales return is recorded at the selling price (100,000 yen), not the cost. Sales Returns is debited and Accounts Receivable is credited. In a perpetual inventory system, an additional entry would return the merchandise to inventory at cost (70,000 yen), but in periodic inventory (Boki Level 3), only the selling price entry is made at the time of return.",
  },
  {
    id: 14,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "Moving average: Beginning 200 units @ 100 yen. Purchase March 5: 300 units @ 120 yen. What is the new moving average cost per unit?",
    options: [
    { text: "112 yen", correct: true },
    { text: "110 yen", correct: false },
    { text: "120 yen", correct: false },
    { text: "100 yen", correct: false }
    ],
    explanation: "Total cost before = 200 × 100 = 20,000 yen. Purchase cost = 300 × 120 = 36,000 yen. New total = 20,000 + 36,000 = 56,000 yen. Total units = 200 + 300 = 500. Moving average = 56,000 ÷ 500 = 112 yen per unit.",
  },
  {
    id: 15,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "Continuing from the previous question (average cost 112 yen per unit, 500 units available), if 200 units are sold, what is the COGS using the moving average method?",
    options: [
    { text: "22,400 yen", correct: true },
    { text: "20,000 yen", correct: false },
    { text: "24,000 yen", correct: false },
    { text: "22,000 yen", correct: false }
    ],
    explanation: "COGS = 200 units × 112 yen = 22,400 yen. The moving average cost at the time of sale is used for the entire batch sold. Remaining inventory = 300 units × 112 = 33,600 yen.",
  },
  {
    id: 16,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "What is a compensating error (相殺的誤謬)?",
    options: [
    { text: "Two or more errors that offset each other, so the trial balance still balances", correct: true },
    { text: "An error that is automatically corrected by the software", correct: false },
    { text: "An error that only affects the income statement", correct: false },
    { text: "An error that only affects the balance sheet", correct: false }
    ],
    explanation: "A compensating error occurs when two or more errors cancel each other out, so the trial balance debit and credit totals remain equal. For example, overstating one account by 10,000 and understating another by 10,000. These are dangerous because the trial balance appears correct.",
  },
  {
    id: 17,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "In a trial balance error search, the difference between debit and credit totals is 36,000 yen. Dividing by 9 gives 4,000. What type of error is most likely?",
    options: [
    { text: "Transposition error (e.g., 40,000 entered as 4,000 or 63 written as 36)", correct: true },
    { text: "Omitted journal entry", correct: false },
    { text: "Wrong account used", correct: false },
    { text: "Correcting entry already made", correct: false }
    ],
    explanation: "36,000 ÷ 9 = 4,000 (an integer). When the difference is divisible by 9, a transposition or slide error is likely. For example, writing 40,000 as 4,000 (slide error) or writing a number with digits swapped (transposition). Check amounts around 4,000 or 40,000.",
  },
  {
    id: 18,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "FIFO: March 1 — 50 units @ 800 yen. March 10 — 100 units @ 900 yen. March 20 — 50 units @ 1,000 yen. 140 units sold. What is COGS?",
    options: [
    { text: "121,000 yen", correct: true },
    { text: "126,000 yen", correct: false },
    { text: "120,000 yen", correct: false },
    { text: "130,000 yen", correct: false }
    ],
    explanation: "FIFO: Sell oldest first. 140 units sold = 50 @ 800 + 90 @ 900 = 40,000 + 81,000 = 121,000 yen. Remaining 60 units = 10 @ 900 + 50 @ 1,000 = 9,000 + 50,000 = 59,000 yen. Verification: Total cost available = 40,000 + 90,000 + 50,000 = 180,000. COGS + Ending = 121,000 + 59,000 = 180,000. Correct!",
  },
  {
    id: 19,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "What is the primary characteristic of the periodic inventory system (棚卸計算法) used in Boki Level 3?",
    options: [
    { text: "Cost of goods sold is determined only at period-end by physical count, not at each sale", correct: true },
    { text: "Inventory is tracked continuously with each purchase and sale", correct: false },
    { text: "No physical count is ever needed", correct: false },
    { text: "Only the income statement is affected", correct: false }
    ],
    explanation: "In the periodic inventory system, the cost of goods sold and ending inventory are determined only at the end of the accounting period through a physical count. During the period, purchases are accumulated in the Purchases account without updating inventory.",
  },
  {
    id: 20,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "A customer returns merchandise worth 50,000 yen that was originally sold on credit. The business had offered a 2% cash discount which the customer had already taken. How should the return be recorded?",
    options: [
    { text: "(Debit) Sales Returns 50,000 / (Credit) Accounts Receivable 50,000", correct: true },
    { text: "(Debit) Sales Returns 49,000 / (Credit) Accounts Receivable 49,000", correct: false },
    { text: "(Debit) Sales Returns 51,000 / (Credit) Accounts Receivable 51,000", correct: false },
    { text: "No entry is needed", correct: false }
    ],
    explanation: "A sales return is recorded at the original selling price before any discount (50,000 yen). The cash discount that was previously granted does not affect the return amount. Sales Returns is debited and Accounts Receivable is credited.",
  },
  {
    id: 21,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "A supplier offers terms 2/10, 1/20, n/30 on a 600,000 yen purchase. If payment is made on day 15, what amount is paid?",
    options: [
    { text: "594,000 yen", correct: true },
    { text: "588,000 yen", correct: false },
    { text: "600,000 yen", correct: false },
    { text: "606,000 yen", correct: false }
    ],
    explanation: "Terms 2/10, 1/20, n/30: 2% discount within 10 days, 1% discount within 20 days, net due in 30 days. Day 15 falls within the 1% discount period. Payment = 600,000 × (1 - 0.01) = 600,000 - 6,000 = 594,000 yen.",
  },
  {
    id: 22,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "Which of the following is NOT a valid method for correcting a trial balance error?",
    options: [
    { text: "Changing the trial balance totals to match without investigating", correct: true },
    { text: "Posting the missing side of a journal entry", correct: false },
    { text: "Correcting the amount in the ledger account", correct: false },
    { text: "Reversing and re-recording an incorrect entry", correct: false }
    ],
    explanation: "Simply changing trial balance totals to match is NEVER acceptable. Errors must be traced to their source and corrected properly — either by posting missing entries, correcting amounts in the ledger, or using proper correction methods.",
  },
  {
    id: 23,
    category: 'inventory-methods',
    categoryLabel: '棚卸資産',
    question: "An error of principle (原理的誤謬) occurs when:",
    options: [
    { text: "A transaction is posted to the wrong type of account (e.g., debiting an expense instead of an asset)", correct: true },
    { text: "The debit and credit amounts don't equal each other", correct: false },
    { text: "A transaction is completely omitted", correct: false },
    { text: "The wrong amount is entered on both sides", correct: false }
    ],
    explanation: "An error of principle occurs when the correct amount is posted to the wrong category of account. For example, recording the purchase of equipment (asset) as an expense. The trial balance will still balance, making this error harder to detect.",
  },
];
