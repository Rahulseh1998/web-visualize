import { Bar, Line, Pie } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

interface ChartRendererProps {
  type: 'piechart' | 'barchart' | 'linechart'
  data: any
  className?: string
}

export default function ChartRenderer({ type, data, className = '' }: ChartRendererProps) {
  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false,
      },
    },
  }

  const renderChart = () => {
    switch (type) {
      case 'barchart':
        return <Bar data={data} options={options} />
      case 'linechart':
        return <Line data={data} options={options} />
      case 'piechart':
        return <Pie data={data} options={options} />
      default:
        return <div>Unsupported chart type</div>
    }
  }

  return (
    <div className={`w-full max-w-3xl mx-auto p-4 ${className}`}>
      {renderChart()}
    </div>
  )
}
