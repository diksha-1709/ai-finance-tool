import { useState, useEffect } from 'react';
import api from '../services/api';
import MonthSelector from '../components/MonthSelector';
import MetricsCard from '../components/MetricsCard';
import BudgetGauge from '../components/BudgetGauge';
import BudgetWarning from '../components/BudgetWarning';
import RecentExpensesList from '../components/RecentExpensesList';
import CategoryChart from '../components/CategoryChart';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { eventEmitter, EVENTS } from '../utils/eventEmitter';
import '../styles/DashboardPage.css';

const DashboardPage = () => {
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  });
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get(`/api/dashboard?month=${selectedMonth}`);
      setDashboardData(response.data);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [selectedMonth]);

  // Listen for expense and budget changes to auto-refresh
  useEffect(() => {
    const handleExpenseChange = () => {
      fetchDashboardData();
    };

    const handleBudgetChange = () => {
      fetchDashboardData();
    };

    eventEmitter.on(EVENTS.EXPENSE_CHANGED, handleExpenseChange);
    eventEmitter.on(EVENTS.BUDGET_CHANGED, handleBudgetChange);

    return () => {
      eventEmitter.off(EVENTS.EXPENSE_CHANGED, handleExpenseChange);
      eventEmitter.off(EVENTS.BUDGET_CHANGED, handleBudgetChange);
    };
  }, [selectedMonth]);

  const handleMonthChange = (month) => {
    setSelectedMonth(month);
  };

  const formatCurrency = (amount) => {
    return `$${parseFloat(amount).toFixed(2)}`;
  };

  if (loading) {
    return (
      <div className="dashboard-page">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <MonthSelector selectedMonth={selectedMonth} onChange={handleMonthChange} />
      </div>

      {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

      {dashboardData && (
        <>
          {/* Budget Warning */}
          {dashboardData.budget?.exceeded && (
            <BudgetWarning amount={dashboardData.budget.remaining} />
          )}

          {/* Metrics Cards */}
          <div className="dashboard-metrics">
            <MetricsCard title="Monthly Total">
              <div className="metric-value primary">
                {formatCurrency(dashboardData.monthlyTotal)}
              </div>
            </MetricsCard>

            <MetricsCard title="Budget Status">
              <BudgetGauge budget={dashboardData.budget} />
            </MetricsCard>
          </div>

          {/* Charts and Recent Expenses */}
          <div className="dashboard-content">
            <div className="dashboard-chart-section">
              <MetricsCard title="Spending by Category">
                <CategoryChart categoryTotals={dashboardData.categoryTotals} />
              </MetricsCard>
            </div>

            <div className="dashboard-recent-section">
              <MetricsCard title="Recent Expenses">
                <RecentExpensesList expenses={dashboardData.recentExpenses} />
              </MetricsCard>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DashboardPage;
