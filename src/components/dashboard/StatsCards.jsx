import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Users, FileText, CreditCard } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

const StatsCards = ({ stats }) => {
  const statItems = [
    {
      label: 'Total Revenue',
      value: formatCurrency(stats?.overview?.totalRevenue || 0),
      icon: DollarSign,
      trend: stats?.overview?.revenueGrowth || 0,
      color: 'primary',
    },
    {
      label: 'Monthly Revenue',
      value: formatCurrency(stats?.overview?.monthlyRevenue || 0),
      icon: TrendingUp,
      trend: 12.5,
      color: 'success',
    },
    {
      label: 'Total Clients',
      value: stats?.overview?.totalClients || 0,
      icon: Users,
      trend: 8.2,
      color: 'primary',
    },
    {
      label: 'Active Invoices',
      value: stats?.overview?.pendingInvoices || 0,
      icon: FileText,
      trend: -3.1,
      color: 'warning',
    },
  ];

  const getTrendColor = (trend) => {
    return trend >= 0 ? 'text-success-600' : 'text-danger-600';
  };

  const getTrendIcon = (trend) => {
    return trend >= 0 ? TrendingUp : TrendingDown;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statItems.map((item, index) => {
        const Icon = item.icon;
        const TrendIcon = getTrendIcon(item.trend);
        
        return (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{item.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {item.value}
                </p>
                <div className={`flex items-center mt-2 ${getTrendColor(item.trend)}`}>
                  <TrendIcon className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">
                    {Math.abs(item.trend)}%
                  </span>
                  <span className="text-sm text-gray-500 ml-1">from last month</span>
                </div>
              </div>
              <div className={`p-3 rounded-lg bg-${item.color}-100`}>
                <Icon className={`w-6 h-6 text-${item.color}-600`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;