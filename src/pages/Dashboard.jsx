import React, { useState, useEffect } from 'react';
import { userAPI } from '../services/api';
import StatsCards from '../components/dashboard/StatsCards';
import RecentActivity from '../components/dashboard/RecentActivity';
import Loader from '../components/ui/Loader';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [dashboardRes, activityRes] = await Promise.all([
        userAPI.getDashboard(),
        userAPI.getActivity({ page: 1, limit: 5 })
      ]);
      
      setStats({
        ...dashboardRes.data.data,
        activities: activityRes.data.data.activities
      });
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-danger-600">{error}</p>
        <button
          onClick={fetchDashboardData}
          className="btn-primary mt-4"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Cards */}
      <StatsCards stats={stats} />

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <RecentActivity activities={stats?.activities} />

        {/* Quick Stats */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-primary-600">
                {stats?.overview?.draftInvoices || 0}
              </div>
              <div className="text-sm text-gray-600">Draft Invoices</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-warning-600">
                {stats?.overview?.overdueInvoices || 0}
              </div>
              <div className="text-sm text-gray-600">Overdue</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-success-600">
                {stats?.overview?.activeContracts || 0}
              </div>
              <div className="text-sm text-gray-600">Active Contracts</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-600">
                {stats?.overview?.totalContracts || 0}
              </div>
              <div className="text-sm text-gray-600">Total Contracts</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;