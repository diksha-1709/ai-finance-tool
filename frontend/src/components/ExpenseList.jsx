import ExpenseItem from './ExpenseItem';

const ExpenseList = ({ expenses, onEdit, onDelete, monthlyTotal, categoryTotals }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  if (expenses.length === 0) {
    return (
      <div className="expense-list-empty">
        <p>No expenses found for this month.</p>
        <p>Add your first expense using the form above.</p>
      </div>
    );
  }

  return (
    <div className="expense-list-container">
      {/* Summary Section */}
      <div className="expense-summary">
        <div className="summary-card">
          <h4>Monthly Total</h4>
          <p className="summary-amount">{formatCurrency(monthlyTotal)}</p>
        </div>
        
        {categoryTotals && Object.keys(categoryTotals).length > 0 && (
          <div className="summary-card">
            <h4>By Category</h4>
            <div className="category-totals">
              {Object.entries(categoryTotals).map(([category, amount]) => (
                <div key={category} className="category-total-item">
                  <span className={`category-label category-${category.toLowerCase()}`}>
                    {category}
                  </span>
                  <span className="category-amount">{formatCurrency(amount)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Expense List */}
      <div className="expense-list">
        <h3>All Expenses ({expenses.length})</h3>
        {expenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;
