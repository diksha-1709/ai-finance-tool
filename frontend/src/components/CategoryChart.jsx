import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const CategoryChart = ({ categoryTotals }) => {
  // Predefined color scheme for expense categories
  const categoryColors = {
    Food: '#FF6384',
    Travel: '#36A2EB',
    Bills: '#FFCE56',
    Shopping: '#9966FF',
    Health: '#4BC0C0',
    Others: '#95A5A6'
  };

  // Check if there's data to display
  if (!categoryTotals || Object.keys(categoryTotals).length === 0) {
    return (
      <div className="chart-empty-state">
        <p>No expense data to display</p>
        <p className="chart-empty-cta">Start tracking your expenses to see spending patterns</p>
      </div>
    );
  }

  // Prepare data for chart
  const categories = Object.keys(categoryTotals);
  const amounts = Object.values(categoryTotals);
  const colors = categories.map(cat => categoryColors[cat] || '#95A5A6');

  const chartData = {
    labels: categories,
    datasets: [
      {
        data: amounts,
        backgroundColor: colors,
        borderColor: colors.map(color => color),
        borderWidth: 1,
      },
    ],
  };

  // Chart options with responsive sizing
  const isMobile = window.innerWidth < 640;
  
  const options = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: isMobile ? 1.2 : 2,
    plugins: {
      legend: {
        position: isMobile ? 'bottom' : 'right',
        labels: {
          padding: isMobile ? 10 : 15,
          font: {
            size: isMobile ? 10 : 12,
          },
          boxWidth: isMobile ? 12 : 15,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.parsed || context.parsed.y || 0;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: $${value.toFixed(2)} (${percentage}%)`;
          },
        },
        padding: isMobile ? 8 : 12,
        titleFont: {
          size: isMobile ? 12 : 14,
        },
        bodyFont: {
          size: isMobile ? 11 : 13,
        },
      },
    },
  };

  // Use Pie chart when categories <= 6, Bar chart when > 6
  const ChartComponent = categories.length <= 6 ? Pie : Bar;

  // Additional options for bar chart
  const barOptions = {
    ...options,
    aspectRatio: isMobile ? 1 : 1.5,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return '$' + value.toFixed(0);
          },
          font: {
            size: isMobile ? 10 : 12,
          },
        },
      },
      x: {
        ticks: {
          font: {
            size: isMobile ? 10 : 12,
          },
        },
      },
    },
  };

  return (
    <div className="category-chart-container">
      <ChartComponent 
        data={chartData} 
        options={categories.length <= 6 ? options : barOptions} 
      />
    </div>
  );
};

export default CategoryChart;
