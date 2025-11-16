const BudgetWarning = ({ amount }) => {
  return (
    <div className="budget-warning">
      <div className="budget-warning-icon">⚠️</div>
      <div className="budget-warning-content">
        <strong>Budget Exceeded!</strong>
        <p>You have exceeded your budget by ${Math.abs(amount).toFixed(2)}</p>
      </div>
    </div>
  );
};

export default BudgetWarning;
