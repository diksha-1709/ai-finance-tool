const BudgetGauge = ({ budget }) => {
  if (!budget) {
    return (
      <div className="budget-gauge-empty">
        <p>No budget set for this month</p>
        <p className="budget-gauge-cta">Set a budget to track your spending</p>
      </div>
    );
  }

  const { amount, used, remaining, exceeded } = budget;
  const percentage = Math.min((used / amount) * 100, 100);

  return (
    <div className="budget-gauge">
      <div className="budget-gauge-bar">
        <div 
          className={`budget-gauge-fill ${exceeded ? 'exceeded' : ''}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <div className="budget-gauge-details">
        <div className="budget-gauge-item">
          <span className="budget-gauge-label">Budget:</span>
          <span className="budget-gauge-value">${amount.toFixed(2)}</span>
        </div>
        <div className="budget-gauge-item">
          <span className="budget-gauge-label">Used:</span>
          <span className="budget-gauge-value">${used.toFixed(2)}</span>
        </div>
        <div className="budget-gauge-item">
          <span className="budget-gauge-label">Remaining:</span>
          <span className={`budget-gauge-value ${remaining < 0 ? 'negative' : 'positive'}`}>
            ${remaining.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BudgetGauge;
