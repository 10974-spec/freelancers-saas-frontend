import React from 'react';
import { FileText, CreditCard, Users, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { formatCurrency, formatDateTime, getStatusColor } from '../../utils/formatters';

const RecentActivity = ({ activities }) => {
  const getActivityIcon = (type) => {
    const icons = {
      invoice: FileText,
      payment: CreditCard,
      contract: Users,
    };
    return icons[type] || FileText;
  };

  const getStatusIcon = (action) => {
    const icons = {
      paid: CheckCircle,
      sent: Clock,
      created: Clock,
      received: CheckCircle,
      signed: CheckCircle,
    };
    return icons[action] || AlertCircle;
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activities?.map((activity, index) => {
          const ActivityIcon = getActivityIcon(activity.type);
          const StatusIcon = getStatusIcon(activity.action);
          
          return (
            <div key={index} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <ActivityIcon className="w-5 h-5 text-primary-600" />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">
                  {activity.message}
                </p>
                <p className="text-sm text-gray-500">
                  {formatDateTime(activity.date)}
                </p>
              </div>
              
              <div className="flex items-center space-x-2">
                {activity.amount && (
                  <span className="text-sm font-medium text-gray-900">
                    {formatCurrency(activity.amount)}
                  </span>
                )}
                <StatusIcon className="w-4 h-4 text-success-500" />
              </div>
            </div>
          );
        })}
        
        {(!activities || activities.length === 0) && (
          <div className="text-center py-8">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No recent activity</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentActivity;