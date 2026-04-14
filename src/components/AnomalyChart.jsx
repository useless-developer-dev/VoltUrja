import { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ScatterController
} from "chart.js"
import { Chart } from "react-chartjs-2"
import { AlertTriangle } from "lucide-react"
import { format } from "date-fns"

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ScatterController
)

export function AnomalyChart({ history, anomalies }) {
  const chartData = useMemo(() => {
    const rawLabels = history.map(item => item.time)
    const labels = rawLabels.map(t => format(new Date(t), "dd MMM HH:mm"))
    const normalLoad = history.map(item => item.load)
    
    const anomalyPoints = Array(history.length).fill(null)
    
    anomalies.forEach(anomaly => {
      const index = history.findIndex(item => item.time === anomaly.time)
      if (index !== -1) {
        anomalyPoints[index] = anomaly.load
      }
    })

    return {
      rawTimes: rawLabels,
      labels,
      datasets: [
        {
          type: "scatter",
          label: "Anomalies",
          data: anomalyPoints,
          backgroundColor: "#ef4444", // red scatter
          borderColor: "#ef4444",
          pointRadius: 6,
          pointHoverRadius: 8,
          pointStyle: 'circle',
          borderWidth: 2,
        },
        {
          type: "line",
          label: "Historical Load",
          data: normalLoad,
          borderColor: "hsl(var(--chart-1))", // blue
          backgroundColor: "hsl(var(--chart-1))",
          tension: 0.4,
          pointRadius: 0,
          pointHitRadius: 10,
          borderWidth: 2,
        }
      ]
    }
  }, [history, anomalies])

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "hsl(var(--foreground))"
        }
      },
      title: {
        display: false,
      },
      tooltip: {
        mode: "index",
        intersect: false,
        backgroundColor: "hsl(var(--card))",
        titleColor: "hsl(var(--foreground))",
        bodyColor: "hsl(var(--muted-foreground))",
        borderColor: "hsl(var(--border))",
        borderWidth: 1,
        callbacks: {
          title: (context) => {
            const dataIndex = context[0].dataIndex
            const fullDate = new Date(context[0].chart.data.rawTimes[dataIndex])
            return `Time: ${format(fullDate, "dd MMM yyyy HH:mm")}`
          },
          label: (context) => {
            const labelStr = context.dataset.label
            return `${labelStr}: ${context.parsed.y.toLocaleString()} MW`
          }
        }
      }
    },
    scales: {
      x: {
        ticks: { 
          color: "hsl(var(--muted-foreground))",
          autoSkip: true,
          maxTicksLimit: 10,
          maxRotation: 45,
          minRotation: 30
        },
        grid: { color: "hsla(var(--foreground), 0.1)" }
      },
      y: {
        ticks: { color: "hsl(var(--muted-foreground))" },
        grid: { color: "hsla(var(--foreground), 0.1)" }
      }
    },
    interaction: {
      mode: "nearest",
      axis: "x",
      intersect: false
    }
  }

  return (
    <Card className="bg-card border-border h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="space-y-1">
          <CardTitle className="text-base flex items-center gap-2">
            <AlertTriangle size={18} className="text-red-500" />
            Energy Anomaly Detection
          </CardTitle>
          <p className="text-sm text-muted-foreground">Historical Load with Highly Detected Abnormalities</p>
        </div>
      </CardHeader>
      <CardContent className="flex-1 pb-6 w-full h-[350px] mt-4">
        {history.length === 0 ? (
          <div className="h-full flex items-center justify-center text-muted-foreground">
            No base data available for this date.
          </div>
        ) : (
          <Chart type="line" options={options} data={chartData} />
        )}
      </CardContent>
    </Card>
  )
}

