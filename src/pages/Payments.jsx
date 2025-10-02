import React, { useState, useEffect } from 'react';
import { CreditCard, Smartphone, DollarSign, Calendar, CheckCircle, XCircle, MoreVertical, TrendingUp } from 'lucide-react';
import { paymentsAPI } from '../services/api';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../components/ui/Table';
import { formatCurrency, formatDate } from '../utils/formatters';
import Loader from '../components/ui/Loader';

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
    fetchStats();
  }, []);

  const fetchPayments = async () => {
    try {
      const response = await paymentsAPI.getAll();
      setPayments(response.data.data);
    } catch (error) {
      console.error('Failed to fetch payments:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await paymentsAPI.getStats();
      setStats(response.data.data);
    } catch (error) {
      console.error('Failed to fetch payment stats:', error);
    }
  };

  const getPaymentMethodIcon = (method) => {
    const icons = {
      mpesa: Smartphone,
      paypal: CreditCard,
      bank: DollarSign,
      cash: DollarSign,
    };
    return icons[method] || CreditCard;
  };

  const getStatusIcon = (status) => {
    return status === 'completed' ? CheckCircle : XCircle;
  };

  const getStatusColor = (status) => {
    const colors = {
      completed: 'text-success-600',
      pending: 'text-warning-600',
      failed: 'text-danger-600',
      refunded: 'text-gray-600',
    };
    return colors[status] || 'text-gray-600';
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
          <p className="text-gray-600">Track and manage your payment transactions</p>
        </div>
      </div>

      {/* Payment Stats */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="text-center">
              <DollarSign className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(stats.totalRevenue)}
              </div>
              <div className="text-sm text-gray-600">Total Revenue</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="text-center">
              <Calendar className="w-8 h-8 text-success-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(stats.monthlyRevenue)}
              </div>
              <div className="text-sm text-gray-600">This Month</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="text-center">
              <TrendingUp className="w-8 h-8 text-warning-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(stats.yearlyRevenue)}
              </div>
              <div className="text-sm text-gray-600">This Year</div>
            </CardContent>
          </Card>
        </div>
      )}

      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold text-gray-900">Payment History</h3>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Invoice</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((payment) => {
                const MethodIcon = getPaymentMethodIcon(payment.paymentMethod);
                const StatusIcon = getStatusIcon(payment.status);
                
                return (
                  <TableRow key={payment._id}>
                    <TableCell className="font-mono text-sm">
                      {payment.transactionId}
                    </TableCell>
                    <TableCell>
                      {payment.invoice?.invoiceNumber || 'N/A'}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <MethodIcon className="w-4 h-4 text-gray-600" />
                        <span className="capitalize">{payment.paymentMethod}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">
                      {formatCurrency(payment.amount, payment.currency)}
                    </TableCell>
                    <TableCell>
                      {formatDate(payment.paymentDate)}
                    </TableCell>
                    <TableCell>
                      <div className={`flex items-center space-x-1 ${getStatusColor(payment.status)}`}>
                        <StatusIcon className="w-4 h-4" />
                        <span className="capitalize">{payment.status}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {payments.length === 0 && (
            <div className="text-center py-12">
              <CreditCard className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No payments found</p>
              <p className="text-sm text-gray-500 mt-2">
                Payments will appear here when clients pay your invoices
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Payments;