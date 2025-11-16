const MetricsCard = ({ title, children, className = '' }) => {
  return (
    <div className={`metrics-card ${className}`}>
      <h3 className="metrics-card-title">{title}</h3>
      <div className="metrics-card-content">
        {children}
      </div>
    </div>
  );
};

export default MetricsCard;
