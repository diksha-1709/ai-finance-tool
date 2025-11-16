const RecentExpensesList = ({ expenses }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatCurrency = (amount) => {
    return `$${parseFloat(amount).toFixed(2)}`;
  };

  const getCategoryClass = (category) => {
    return `category-${category.toLowerCase()}`;
  };

  if (!expenses || expenses.length === 0) {
    return (
      <div className="recent-expenses-empty">
        <p>No expenses recorded yet</p>
      </div>
    );
  }

  return (
    <div className="recent-expenses-list">
      {expenses.map((expense) => (
        <div key={expense.id} className="recent-expense-item">
          <div className="recent-expense-main">
            <span className="recent-expense-amount">{formatCurrency(expense.amount)}</span>
            <span className={`recent-expense-category ${getCategoryClass(expense.category)}`}>
              {expense.category}
            </span>
          </div>
          <div className="recent-expense-details">
            <span className="recent-expense-date">{formatDate(expense.date)}</span>
            {expense.notes && (
              <span className="recent-expense-notes">{expense.notes}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecentExpensesList;
