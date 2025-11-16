import { useState, useEffect } from 'react';
import { extractValidationErrors, mergeValidationErrors } from '../utils/validationHelper';

const BudgetForm = ({ budget, month, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    month: '',
    amount: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (budget) {
      setFormData({
        month: budget.month,
        amount: budget.amount.toString(),
      });
    } else if (month) {
      setFormData((prev) => ({ ...prev, month }));
    }
  }, [budget, month]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.month || formData.month.trim() === '') {
      newErrors.month = 'Month is required';
    } else {
      // Validate YYYY-MM format
      const monthRegex = /^\d{4}-(0[1-9]|1[0-2])$/;
      if (!monthRegex.test(formData.month)) {
        newErrors.month = 'Month must be in YYYY-MM format';
      }
    }

    if (!formData.amount || formData.amount.trim() === '') {
      newErrors.amount = 'Amount is required';
    } else if (isNaN(formData.amount) || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be a positive number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const result = await onSubmit({
        ...formData,
        amount: parseFloat(formData.amount),
      });
      
      // Handle API validation errors
      if (result && !result.success && result.error) {
        const apiErrors = extractValidationErrors(result.error);
        if (Object.keys(apiErrors).length > 0) {
          setErrors(prev => mergeValidationErrors(prev, apiErrors));
        }
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="budget-form">
      <h3>{budget ? 'Update Budget' : 'Set Budget'}</h3>
      
      <div className="form-group">
        <label htmlFor="month">Month *</label>
        <input
          type="month"
          id="month"
          name="month"
          value={formData.month}
          onChange={handleChange}
          className={errors.month ? 'error' : ''}
          disabled={!!budget}
        />
        {errors.month && <span className="error-text">{errors.month}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="amount">Budget Amount *</label>
        <input
          type="number"
          id="amount"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          step="0.01"
          min="0.01"
          placeholder="0.00"
          className={errors.amount ? 'error' : ''}
        />
        {errors.amount && <span className="error-text">{errors.amount}</span>}
      </div>

      <div className="form-actions">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        )}
        <button type="submit" className="btn-primary">
          {budget ? 'Update Budget' : 'Set Budget'}
        </button>
      </div>
    </form>
  );
};

export default BudgetForm;
