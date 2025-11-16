const BudgetDisplay = ({ budgetData, onEdit }) => {
  if (!budgetData || !budgetData.budget) {
    return (
      <div className="budget-display no-budget">
        <div className="no-budget-message">
          <p>No budget set for this month</p>
          <p className="no-budget-hint">Set a budget to track your spending</p>
        </div>
      </div>
    );
  }

  const { budget, totalExpenses, remaining, exceeded } = budgetData;
  const usedPercentage = budget.amount > 0 ? (totalExpenses / budget.amount) * 100 : 0;

  return (
    <div className="budget-display">
      <div className="budget-header">
        <h3>Budget Overview</h3>
        {onEdit && (
          <button onClick={onEdit} className="btn-edit-budget">
            Edit
          </button>
        )}
      </div>

      <div className="budget-cards">
        <div className="budget-card">
          <div className="budget-card-label">Budget Amount</div>
          <div className="budget-card-value">${budget.amount.toFixed(2)}</div>
        </div>

        <div className="budget-card">
          <div className="budget-card-label">Total Spent</div>
          <div className="budget-card-value">${totalExpenses.toFixed(2)}</div>
        </div>

        <div className="budget-card">
          <div className="budget-card-label">Remaining</div>
          <div className={`budget-card-value ${exceeded ? 'negative' : 'positive'}`}>
            ${remaining.toFixed(2)}
          </div>
        </div>
      </div>

      <div className="budget-progress">
        <div className="budget-progress-header">
          <span>Budget Usage</span>
          <span className={exceeded ? 'exceeded' : ''}>
            {usedPercentage.toFixed(1)}%
          </span>
        </div>
        <div className="budget-progress-bar">
          <div
            className={`budget-progress-fill ${exceeded ? 'exceeded' : ''}`}
            style={{ width: `${Math.min(usedPercentage, 100)}%` }}
          ></div>
        </div>
      </div>

      {exceeded && (
        <div className="budget-warning">
          <span className="warning-icon">⚠️</span>
          <span>You have exceeded your budget by ${Math.abs(remaining).toFixed(2)}</span>
        </div>
      )}
    </div>
  );
};

export default BudgetDisplay;
