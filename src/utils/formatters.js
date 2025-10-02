export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateTime = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getStatusColor = (status) => {
  const colors = {
    draft: 'bg-gray-100 text-gray-800',
    sent: 'bg-blue-100 text-blue-800',
    paid: 'bg-success-100 text-success-800',
    overdue: 'bg-danger-100 text-danger-800',
    cancelled: 'bg-gray-100 text-gray-800',
    active: 'bg-success-100 text-success-800',
    completed: 'bg-blue-100 text-blue-800',
    pending: 'bg-warning-100 text-warning-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

export const generateInvoiceNumber = () => {
  return `INV-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
};