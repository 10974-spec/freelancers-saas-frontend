export const INVOICE_STATUS = {
  DRAFT: 'draft',
  SENT: 'sent',
  PAID: 'paid',
  OVERDUE: 'overdue',
  CANCELLED: 'cancelled',
};

export const PAYMENT_METHODS = {
  MPESA: 'mpesa',
  PAYPAL: 'paypal',
  BANK: 'bank',
  CASH: 'cash',
};

export const EXPENSE_CATEGORIES = [
  'office-supplies',
  'software',
  'hardware',
  'travel',
  'meals',
  'education',
  'marketing',
  'professional-services',
  'insurance',
  'utilities',
  'rent',
  'internet',
  'phone',
  'transportation',
  'other',
];

export const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'KES', symbol: 'KSh', name: 'Kenyan Shilling' },
];