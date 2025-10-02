import React, { useState, useEffect } from 'react';
import { Calculator, Download, TrendingUp, Calendar, DollarSign, CheckCircle } from 'lucide-react';
import { taxAPI } from '../services/api';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../components/ui/Table';
import { formatCurrency, formatDate } from '../utils/formatters';
import Loader from '../components/ui/Loader';

const Taxes = () => {
  const [taxRecords, setTaxRecords] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTaxData();
  }, []);

  const fetchTaxData = async () => {
    try {
      const [recordsRes, summaryRes] = await Promise.all([
        taxAPI.getAll(),
        taxAPI.getSummary()
      ]);
      setTaxRecords(recordsRes.data.data);
      setSummary(summaryRes.data.data);
    } catch (error) {
      console.error('Failed to fetch tax data:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateTaxSavings = () => {
    if (!summary?.currentYear) return 0;
    return summary.currentYear.totalExpenses * (summary.currentYear.totalTax / summary.currentYear.totalIncome);
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tax Management</h1>
          <p className="text-gray-600">Track and plan your tax obligations</p>
        </div>
        <Button>
          <Calculator className="w-4 h-4 mr-2" />
          Calculate Tax
        </Button>
      </div>

      {/* Tax Overview */}
      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="text-center">
              <DollarSign className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(summary.currentYear.totalIncome)}
              </div>
              <div className="text-sm text-gray-600">Total Income</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="text-center">
              <TrendingUp className="w-8 h-8 text-success-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(summary.currentYear.totalExpenses)}
              </div>
              <div className="text-sm text-gray-600">Total Expenses</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="text-center">
              <Calculator className="w-8 h-8 text-warning-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(summary.currentYear.totalTax)}
              </div>
              <div className="text-sm text-gray-600">Estimated Tax</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="text-center">
              <CheckCircle className="w-8 h-8 text-gray-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(calculateTaxSavings())}
              </div>
              <div className="text-sm text-gray-600">Tax Savings</div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tax Records */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold text-gray-900">Tax Records</h3>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Period</TableHead>
                <TableHead>Income</TableHead>
                <TableHead>Expenses</TableHead>
                <TableHead>Taxable Income</TableHead>
                <TableHead>Tax Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {taxRecords.map((record) => (
                <TableRow key={record._id}>
                  <TableCell className="font-medium">
                    {record.quarter ? `Q${record.quarter} ${record.year}` : `Year ${record.year}`}
                  </TableCell>
                  <TableCell>{formatCurrency(record.income)}</TableCell>
                  <TableCell>{formatCurrency(record.expenses)}</TableCell>
                  <TableCell>{formatCurrency(record.income - record.expenses)}</TableCell>
                  <TableCell className="font-medium">
                    {formatCurrency(record.taxAmount)}
                  </TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      record.status === 'paid' 
                        ? 'bg-success-100 text-success-800'
                        : record.status === 'filed'
                        ? 'bg-warning-100 text-warning-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {record.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    {record.dueDate ? formatDate(record.dueDate) : 'N/A'}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <Download className="w-4 h-4" />
                      </button>
                      {record.status !== 'paid' && (
                        <Button size="sm">
                          Mark Paid
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {taxRecords.length === 0 && (
            <div className="text-center py-12">
              <Calculator className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No tax records found</p>
              <Button className="mt-4">
                <Calculator className="w-4 h-4 mr-2" />
                Calculate Your First Tax
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Taxes;