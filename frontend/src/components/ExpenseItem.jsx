const ExpenseItem = ({ expense, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="expense-item">
      <div className="expense-info">
        <div className="expense-main">
          <span className="expense-amount">{formatCurrency(expense.amount)}</span>
          <span className={`expense-category category-${expense.category.toLowerCase()}`}>
            {expense.category}
          </span>
        </div>
        <div className="expense-details">
          <span className="expense-date">{formatDate(expense.date)}</span>
          {expense.notes && (
            <span className="expense-notes">{expense.notes}</span>
          )}
        </div>
      </div>
      <div className="expense-actions">
        <button onClick={() => onEdit(expense)} className="btn-edit" title="Edit">
          ✏️
        </button>
        <button onClick={() => onDelete(expense)} className="btn-delete" title="Delete">
          🗑️
        </button>
      </div>
    </div>
  );
};

export default ExpenseItem;
