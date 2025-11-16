import { useState, useEffect } from 'react';
import api, { showSuccess } from '../services/api';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import MonthSelector from '../components/MonthSelector';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import ConfirmDialog from '../components/ConfirmDialog';
import { eventEmitter, EVENTS } from '../utils/eventEmitter';
import '../styles/ExpensesPage.css';

const ExpensesPage = () => {
  // Get current month in YYYY-MM format
  const getCurrentMonth = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  };

  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());
  const [expenses, setExpenses] = useState([]);
  const [monthlyTotal, setMonthlyTotal] = useState(0);
  const [categoryTotals, setCategoryTotals] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [editingExpense, setEditingExpense] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Fetch expenses when month changes
  useEffect(() => {
    fetchExpenses();
  }, [selectedMonth]);

  const fetchExpenses = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await api.get(`/api/expenses?month=${selectedMonth}`);
      setExpenses(response.data.expenses || []);
      setMonthlyTotal(response.data.monthlyTotal || 0);
      setCategoryTotals(response.data.categoryTotals || {});
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to fetch expenses');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateExpense = async (expenseData) => {
    setLoading(true);
    setError('');
    
    try {
      await api.post('/api/expenses', expenseData);
      await fetchExpenses(); // Refresh the list
      setShowForm(false);
      showSuccess('Expense created successfully!');
      eventEmitter.emit(EVENTS.EXPENSE_CHANGED); // Notify other components
      return { success: true };
    } catch (err) {
      // Error toast is already shown by API interceptor
      setError(err.response?.data?.error?.message || 'Failed to create expense');
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateExpense = async (expenseData) => {
    setLoading(true);
    setError('');
    
    try {
      await api.put(`/api/expenses/${editingExpense.id}`, expenseData);
      await fetchExpenses(); // Refresh the list
      setEditingExpense(null);
      showSuccess('Expense updated successfully!');
      eventEmitter.emit(EVENTS.EXPENSE_CHANGED); // Notify other components
      return { success: true };
    } catch (err) {
      // Error toast is already shown by API interceptor
      setError(err.response?.data?.error?.message || 'Failed to update expense');
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteExpense = async () => {
    if (!deleteConfirm) return;
    
    setLoading(true);
    setError('');
    
    try {
      await api.delete(`/api/expenses/${deleteConfirm.id}`);
      await fetchExpenses(); // Refresh the list
      setDeleteConfirm(null);
      showSuccess('Expense deleted successfully!');
      eventEmitter.emit(EVENTS.EXPENSE_CHANGED); // Notify other components
    } catch (err) {
      // Error toast is already shown by API interceptor
      setError(err.response?.data?.error?.message || 'Failed to delete expense');
      setDeleteConfirm(null);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setShowForm(false);
  };

  const handleDelete = (expense) => {
    setDeleteConfirm(expense);
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  const handleCancelCreate = () => {
    setShowForm(false);
  };

  const handleAddNew = () => {
    setEditingExpense(null);
    setShowForm(true);
  };

  return (
    <div className="page-container expenses-page">
      <div className="page-header">
        <h1>Expense Management</h1>
        <MonthSelector selectedMonth={selectedMonth} onChange={setSelectedMonth} />
      </div>

      {error && <ErrorMessage message={error} onClose={() => setError('')} />}

      {/* Add New Expense Button */}
      {!showForm && !editingExpense && (
        <button onClick={handleAddNew} className="btn-primary btn-add-expense">
          + Add New Expense
        </button>
      )}

      {/* Expense Form */}
      {(showForm || editingExpense) && (
        <div className="form-section">
          <ExpenseForm
            expense={editingExpense}
            onSubmit={editingExpense ? handleUpdateExpense : handleCreateExpense}
            onCancel={editingExpense ? handleCancelEdit : handleCancelCreate}
          />
        </div>
      )}

      {/* Loading Spinner */}
      {loading && <LoadingSpinner />}

      {/* Expense List */}
      {!loading && (
        <ExpenseList
          expenses={expenses}
          onEdit={handleEdit}
          onDelete={handleDelete}
          monthlyTotal={monthlyTotal}
          categoryTotals={categoryTotals}
        />
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deleteConfirm}
        title="Delete Expense"
        message={`Are you sure you want to delete this expense of $${deleteConfirm?.amount}?`}
        onConfirm={handleDeleteExpense}
        onCancel={() => setDeleteConfirm(null)}
      />
    </div>
  );
};

export default ExpensesPage;
