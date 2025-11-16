import { useState, useEffect } from 'react';
import api, { showSuccess } from '../services/api';
import BudgetForm from '../components/BudgetForm';
import BudgetDisplay from '../components/BudgetDisplay';
import MonthSelector from '../components/MonthSelector';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { eventEmitter, EVENTS } from '../utils/eventEmitter';
import '../styles/BudgetPage.css';

const BudgetPage = () => {
  const [selectedMonth, setSelectedMonth] = useState('');
  const [budgetData, setBudgetData] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Initialize with current month
  useEffect(() => {
    const today = new Date();
    const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
    setSelectedMonth(currentMonth);
  }, []);

  // Fetch budget data when month changes
  useEffect(() => {
    if (selectedMonth) {
      fetchBudgetData();
    }
  }, [selectedMonth]);

  const fetchBudgetData = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get(`/api/budget?month=${selectedMonth}`);
      setBudgetData(response.data);
      setShowForm(false);
    } catch (err) {
      if (err.response?.status === 404) {
        // No budget set for this month
        setBudgetData(null);
      } else {
        setError(err.response?.data?.error?.message || 'Failed to fetch budget data');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBudget = async (formData) => {
    try {
      setLoading(true);
      setError('');
      await api.post('/api/budget', formData);
      await fetchBudgetData();
      showSuccess('Budget created successfully!');
      eventEmitter.emit(EVENTS.BUDGET_CHANGED); // Notify other components
      return { success: true };
    } catch (err) {
      // Error toast is already shown by API interceptor
      if (err.response?.status === 409) {
        setError('A budget already exists for this month');
      } else {
        setError(err.response?.data?.error?.message || 'Failed to create budget');
      }
      setLoading(false);
      return { success: false, error: err };
    }
  };

  const handleUpdateBudget = async (formData) => {
    try {
      setLoading(true);
      setError('');
      await api.put(`/api/budget/${budgetData.budget.id}`, {
        amount: formData.amount,
      });
      await fetchBudgetData();
      showSuccess('Budget updated successfully!');
      eventEmitter.emit(EVENTS.BUDGET_CHANGED); // Notify other components
      return { success: true };
    } catch (err) {
      // Error toast is already shown by API interceptor
      setError(err.response?.data?.error?.message || 'Failed to update budget');
      setLoading(false);
      return { success: false, error: err };
    }
  };

  const handleSubmit = (formData) => {
    if (budgetData?.budget) {
      handleUpdateBudget(formData);
    } else {
      handleCreateBudget(formData);
    }
  };

  const handleEdit = () => {
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setError('');
  };

  return (
    <div className="budget-page">
      <div className="page-header">
        <h1>Budget Management</h1>
        <MonthSelector selectedMonth={selectedMonth} onChange={setSelectedMonth} />
      </div>

      {error && <ErrorMessage message={error} onClose={() => setError('')} />}

      {loading && <LoadingSpinner />}

      {!loading && (
        <>
          {showForm || !budgetData?.budget ? (
            <div className="form-section">
              <BudgetForm
                budget={budgetData?.budget}
                month={selectedMonth}
                onSubmit={handleSubmit}
                onCancel={budgetData?.budget ? handleCancel : null}
              />
            </div>
          ) : (
            <>
              {!showForm && (
                <button
                  onClick={() => setShowForm(true)}
                  className="btn-primary btn-set-budget"
                  style={{ display: budgetData?.budget ? 'none' : 'block' }}
                >
                  Set Budget for This Month
                </button>
              )}
            </>
          )}

          {!showForm && (
            <BudgetDisplay budgetData={budgetData} onEdit={handleEdit} />
          )}
        </>
      )}
    </div>
  );
};

export default BudgetPage;
