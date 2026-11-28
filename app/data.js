// data.js — the demo household: categories, starter plans, three months of
// ledger entries, recurring bills, savings goals, and the guide checklist.

export const DEMO_TODAY = '2026-11-28';
export const START_MONTH = '2026-11';
export const HOUSEHOLD_NAME = 'The Hartley household';

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', kind: 'need', color: '#17594a' },
  { id: 'groceries', name: 'Groceries', kind: 'need', color: '#6a994e' },
  { id: 'utilities', name: 'Utilities', kind: 'need', color: '#38618c' },
  { id: 'transport', name: 'Transport', kind: 'need', color: '#bc6c25' },
  { id: 'health', name: 'Health', kind: 'need', color: '#7f5539' },
  { id: 'kids', name: 'Kids & school', kind: 'need', color: '#b56576' },
  { id: 'dining', name: 'Dining out', kind: 'want', color: '#b3502e' },
  { id: 'shopping', name: 'Shopping', kind: 'want', color: '#e07a5f' },
  { id: 'fun', name: 'Fun & media', kind: 'want', color: '#d9a441' },
  { id: 'personal', name: 'Personal care', kind: 'want', color: '#81b29a' },
  { id: 'savings', name: 'Savings & debt', kind: 'save', color: '#b97e14' },
];

export const INCOME_CATEGORY = { id: 'income', name: 'Income', kind: 'income', color: '#17594a' };

export const KIND_LABELS = {
  need: 'Needs',
  want: 'Wants',
  save: 'Savings',
  income: 'Income',
};

export const KIND_TARGETS = { need: 50, want: 30, save: 20 };

export const STARTER_PLANS = {
  housing: 1520,
  groceries: 680,
  utilities: 260,
  transport: 340,
  health: 180,
  kids: 240,
  dining: 280,
  shopping: 320,
  fun: 180,
  personal: 140,
  savings: 1050,
};

function entry(id, date, description, categoryId, amount, type) {
  return { id, date, description, categoryId, amount, type };
}

export const SEED_TRANSACTIONS = [
  // November 2026
  entry('n01', '2026-11-01', 'Maya salary — Northgate School', 'income', 3420, 'in'),
  entry('n02', '2026-11-01', 'Rent — Maple Street', 'housing', 1520, 'out'),
  entry('n03', '2026-11-02', 'Transfer to emergency fund', 'savings', 600, 'save'),
  entry('n04', '2026-11-03', 'Market Basket — weekly shop', 'groceries', 168.4, 'out'),
  entry('n05', '2026-11-03', 'Gym membership', 'health', 45, 'out'),
  entry('n06', '2026-11-04', 'School lunches top-up', 'kids', 85, 'out'),
  entry('n07', '2026-11-05', 'Home store — bulbs & storage boxes', 'shopping', 58.2, 'out'),
  entry('n08', '2026-11-06', 'Car insurance', 'transport', 142, 'out'),
  entry('n09', '2026-11-07', 'Pizza night', 'dining', 46.5, 'out'),
  entry('n10', '2026-11-08', 'Fuel', 'transport', 56.3, 'out'),
  entry('n11', '2026-11-09', 'Internet — Fiberline', 'utilities', 79, 'out'),
  entry('n12', '2026-11-09', 'Cinema tickets', 'fun', 36, 'out'),
  entry('n13', '2026-11-10', 'Market Basket — weekly shop', 'groceries', 154.25, 'out'),
  entry('n14', '2026-11-11', 'Winter boots — Leo', 'kids', 64.99, 'out'),
  entry('n15', '2026-11-12', 'Electric & gas', 'utilities', 168, 'out'),
  entry('n16', '2026-11-12', 'Haircuts', 'personal', 52, 'out'),
  entry('n17', '2026-11-13', 'Café lunch', 'dining', 28.4, 'out'),
  entry('n18', '2026-11-14', 'Pharmacy', 'health', 32.6, 'out'),
  entry('n19', '2026-11-15', 'Tom salary — City Works', 'income', 2430, 'in'),
  entry('n20', '2026-11-15', 'Streaming bundle', 'fun', 38, 'out'),
  entry('n21', '2026-11-16', 'Transfer to coast-house fund', 'savings', 300, 'save'),
  entry('n22', '2026-11-16', 'Winter coats — sale', 'shopping', 189, 'out'),
  entry('n23', '2026-11-17', 'FreshMart — weekly shop', 'groceries', 171.9, 'out'),
  entry('n24', '2026-11-18', 'Art club fees', 'kids', 45, 'out'),
  entry('n25', '2026-11-19', 'Fuel', 'transport', 48.9, 'out'),
  entry('n26', '2026-11-20', 'Noodle house — family dinner', 'dining', 72.8, 'out'),
  entry('n27', '2026-11-21', 'Dentist copay', 'health', 60, 'out'),
  entry('n28', '2026-11-22', 'Bus passes', 'transport', 40, 'out'),
  entry('n29', '2026-11-22', 'Board game', 'fun', 29.99, 'out'),
  entry('n30', '2026-11-23', 'Online order — kettle', 'shopping', 42.99, 'out'),
  entry('n31', '2026-11-24', 'Market Basket — weekly shop', 'groceries', 159.6, 'out'),
  entry('n32', '2026-11-24', 'Skincare restock', 'personal', 34.5, 'out'),
  entry('n33', '2026-11-25', 'Takeaway curry', 'dining', 54.2, 'out'),
  entry('n34', '2026-11-26', 'Corner store top-up', 'groceries', 38.75, 'out'),
  entry('n35', '2026-11-26', 'Birthday gift — Grandma', 'shopping', 55, 'out'),
  entry('n36', '2026-11-27', 'Coffee & pastries', 'dining', 19.6, 'out'),
  // October 2026
  entry('o01', '2026-10-01', 'Maya salary — Northgate School', 'income', 3420, 'in'),
  entry('o02', '2026-10-01', 'Rent — Maple Street', 'housing', 1520, 'out'),
  entry('o03', '2026-10-02', 'Transfer to emergency fund', 'savings', 600, 'save'),
  entry('o04', '2026-10-02', 'School supplies', 'kids', 73.5, 'out'),
  entry('o05', '2026-10-03', 'Gym membership', 'health', 45, 'out'),
  entry('o06', '2026-10-04', 'Market Basket — weekly shop', 'groceries', 158.2, 'out'),
  entry('o07', '2026-10-06', 'Car insurance', 'transport', 142, 'out'),
  entry('o08', '2026-10-07', 'Home store — cleaning bits', 'shopping', 44.1, 'out'),
  entry('o09', '2026-10-08', 'Burgers', 'dining', 52.3, 'out'),
  entry('o10', '2026-10-09', 'Internet — Fiberline', 'utilities', 79, 'out'),
  entry('o11', '2026-10-10', 'Fuel', 'transport', 52.4, 'out'),
  entry('o12', '2026-10-11', 'FreshMart — weekly shop', 'groceries', 166.75, 'out'),
  entry('o13', '2026-10-12', 'Concert tickets', 'fun', 64, 'out'),
  entry('o14', '2026-10-13', 'Electric & gas', 'utilities', 154, 'out'),
  entry('o15', '2026-10-14', 'Haircut', 'personal', 28, 'out'),
  entry('o16', '2026-10-15', 'Tom salary — City Works', 'income', 2430, 'in'),
  entry('o17', '2026-10-15', 'School lunches top-up', 'kids', 85, 'out'),
  entry('o18', '2026-10-15', 'Streaming bundle', 'fun', 38, 'out'),
  entry('o19', '2026-10-16', 'Transfer to coast-house fund', 'savings', 300, 'save'),
  entry('o20', '2026-10-17', 'Pharmacy', 'health', 21.8, 'out'),
  entry('o21', '2026-10-18', 'Market Basket — weekly shop', 'groceries', 149.4, 'out'),
  entry('o22', '2026-10-19', 'Water', 'utilities', 52, 'out'),
  entry('o23', '2026-10-19', 'Café lunch', 'dining', 24.6, 'out'),
  entry('o24', '2026-10-20', 'Shoes — Maya', 'shopping', 89.99, 'out'),
  entry('o25', '2026-10-21', 'Phones', 'utilities', 96, 'out'),
  entry('o26', '2026-10-23', 'Toiletries', 'personal', 29.4, 'out'),
  entry('o27', '2026-10-24', 'Weekend tutoring — Maya', 'income', 180, 'in'),
  entry('o28', '2026-10-24', 'Car service deposit', 'transport', 120, 'out'),
  entry('o29', '2026-10-24', 'Tutoring pay to savings', 'savings', 180, 'save'),
  entry('o30', '2026-10-25', 'Market Basket — weekly shop', 'groceries', 172.1, 'out'),
  entry('o31', '2026-10-26', 'Family dinner', 'dining', 68.9, 'out'),
  entry('o32', '2026-10-27', 'Field trip', 'kids', 30, 'out'),
  entry('o33', '2026-10-28', 'Books', 'shopping', 36.5, 'out'),
  // September 2026
  entry('s01', '2026-09-01', 'Maya salary — Northgate School', 'income', 3420, 'in'),
  entry('s02', '2026-09-01', 'Rent — Maple Street', 'housing', 1520, 'out'),
  entry('s03', '2026-09-02', 'Transfer to emergency fund', 'savings', 600, 'save'),
  entry('s04', '2026-09-03', 'Gym membership', 'health', 45, 'out'),
  entry('s05', '2026-09-03', 'Back-to-school kit', 'kids', 142.75, 'out'),
  entry('s06', '2026-09-05', 'Market Basket — weekly shop', 'groceries', 162.3, 'out'),
  entry('s07', '2026-09-06', 'Car insurance', 'transport', 142, 'out'),
  entry('s08', '2026-09-08', 'Kitchen bits', 'shopping', 67.4, 'out'),
  entry('s09', '2026-09-09', 'Internet — Fiberline', 'utilities', 79, 'out'),
  entry('s10', '2026-09-10', 'Pizza night', 'dining', 44.2, 'out'),
  entry('s11', '2026-09-11', 'Haircuts', 'personal', 52, 'out'),
  entry('s12', '2026-09-12', 'FreshMart — weekly shop', 'groceries', 148.9, 'out'),
  entry('s13', '2026-09-12', 'Electric & gas', 'utilities', 141, 'out'),
  entry('s14', '2026-09-14', 'Fuel', 'transport', 49.8, 'out'),
  entry('s15', '2026-09-15', 'Tom salary — City Works', 'income', 2430, 'in'),
  entry('s16', '2026-09-15', 'School lunches top-up', 'kids', 85, 'out'),
  entry('s17', '2026-09-15', 'Streaming bundle', 'fun', 38, 'out'),
  entry('s18', '2026-09-16', 'Transfer to coast-house fund', 'savings', 250, 'save'),
  entry('s19', '2026-09-18', 'Water', 'utilities', 50, 'out'),
  entry('s20', '2026-09-19', 'Market Basket — weekly shop', 'groceries', 170.25, 'out'),
  entry('s21', '2026-09-19', 'Museum day', 'fun', 42, 'out'),
  entry('s22', '2026-09-20', 'Physio session', 'health', 55, 'out'),
  entry('s23', '2026-09-21', 'Phones', 'utilities', 96, 'out'),
  entry('s24', '2026-09-22', 'Football boots', 'kids', 58, 'out'),
  entry('s25', '2026-09-24', 'Café lunch', 'dining', 26.8, 'out'),
  entry('s26', '2026-09-25', 'Jacket — Tom', 'shopping', 79.99, 'out'),
  entry('s27', '2026-09-26', 'Market Basket — weekly shop', 'groceries', 155.6, 'out'),
  entry('s28', '2026-09-28', 'Bus passes', 'transport', 40, 'out'),
];

export const SEED_BILLS = [
  { id: 'b1', name: 'Rent — Maple Street', amount: 1520, dueDay: 1, categoryId: 'housing', autopay: true, paidMonths: ['2026-09', '2026-10', '2026-11'] },
  { id: 'b2', name: 'Gym membership', amount: 45, dueDay: 3, categoryId: 'health', autopay: true, paidMonths: ['2026-09', '2026-10', '2026-11'] },
  { id: 'b3', name: 'Car insurance', amount: 142, dueDay: 6, categoryId: 'transport', autopay: true, paidMonths: ['2026-09', '2026-10', '2026-11'] },
  { id: 'b4', name: 'Internet — Fiberline', amount: 79, dueDay: 9, categoryId: 'utilities', autopay: true, paidMonths: ['2026-09', '2026-10', '2026-11'] },
  { id: 'b5', name: 'Electric & gas', amount: 168, dueDay: 12, categoryId: 'utilities', autopay: false, paidMonths: ['2026-09', '2026-10', '2026-11'] },
  { id: 'b6', name: 'Streaming bundle', amount: 38, dueDay: 15, categoryId: 'fun', autopay: true, paidMonths: ['2026-09', '2026-10', '2026-11'] },
  { id: 'b7', name: 'Water', amount: 54, dueDay: 29, categoryId: 'utilities', autopay: false, paidMonths: ['2026-09', '2026-10'] },
  { id: 'b8', name: 'Phones', amount: 96, dueDay: 30, categoryId: 'utilities', autopay: false, paidMonths: ['2026-09', '2026-10'] },
];

export const SEED_GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 10000, saved: 6420, targetDate: '2027-06-30', note: 'Three months of essentials, kept in an instant-access account.' },
  { id: 'g2', name: 'Coast house week', target: 2400, saved: 1350, targetDate: '2027-07-01', note: 'Seven nights near the sea for four, booked early for the discount.' },
  { id: 'g3', name: 'New bikes for the kids', target: 600, saved: 410, targetDate: '2026-12-20', note: 'Two second-hand bikes plus helmets before the holidays.' },
  { id: 'g4', name: 'Garden shed', target: 800, saved: 800, targetDate: '2026-10-31', note: 'Finished in October — tools finally out of the hallway.' },
];

export const SEED_CHECKLIST = [
  { id: 'c1', text: 'List every regular bill with its due day', done: true },
  { id: 'c2', text: 'Move savings on payday, before spending starts', done: true },
  { id: 'c3', text: 'Give groceries a weekly cap and shop with a list', done: true },
  { id: 'c4', text: 'Keep a $200 buffer for small surprises', done: true },
  { id: 'c5', text: 'Review subscriptions every quarter and cancel one', done: false },
  { id: 'c6', text: 'Plan one no-spend weekend each month', done: false },
  { id: 'c7', text: 'Check the budget together for 15 minutes each Sunday', done: true },
  { id: 'c8', text: 'Raise savings by $25 after every pay rise', done: false },
];

export function buildSeedState() {
  return {
    version: 1,
    month: START_MONTH,
    plans: { ...STARTER_PLANS },
    transactions: SEED_TRANSACTIONS.map((item) => ({ ...item })),
    bills: SEED_BILLS.map((bill) => ({ ...bill, paidMonths: [...bill.paidMonths] })),
    goals: SEED_GOALS.map((goal) => ({ ...goal })),
    checklist: SEED_CHECKLIST.map((item) => ({ ...item })),
  };
}
