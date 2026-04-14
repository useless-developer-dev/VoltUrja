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
  Legend
} from "chart.js"
import { Line } from "react-chartjs-2"
import { TrendingUp } from "lucide-react"
import { format } from "date-fns"

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

export function ForecastChart({ history, forecast, anomalies }) {
  const chartData = useMemo(() => {
    const allTimes = new Set([...history.map(d => d.time), ...forecast.map(d => d.time)])
    const sortedTimes = Array.from(allTimes).sort()

    const historyData = sortedTimes.map(t => {
      const point = history.find(h => h.time === t)
      return point ? point.load : null
    })

    const forecastData = sortedTimes.map(t => {
      const point = forecast.find(f => f.time === t)
      return point ? point.load : null
    })

    const anomalyData = sortedTimes.map(t => {
      const isAnomaly = anomalies.find(a => a.time === t)
      if (isAnomaly) {
        return isAnomaly.load
      }
      return null
    })

    return {
      // Keep track of the full raw string for Tooltips, formatted for display
      rawTimes: sortedTimes,
      labels: sortedTimes.map(t => format(new Date(t), "dd MMM HH:mm")),
      datasets: [
        {
          label: "Anomalies",
          data: anomalyData,
          backgroundColor: "#ef4444", // red dot over anomaly
          borderColor: "#ef4444",
          pointRadius: 6,
          pointHoverRadius: 8,
          pointStyle: 'circle',
          borderWidth: 2,
          showLine: false, // only scatter points
          type: 'line'
        },
        {
          label: "Historical Load",
          data: historyData,
          borderColor: "hsl(var(--chart-1))", // blue
          backgroundColor: "hsl(var(--chart-1))",
          tension: 0.4,
          pointRadius: 0,
          pointHitRadius: 10,
          borderWidth: 2,
        },
        {
          label: "Forecast Load",
          data: forecastData,
          borderColor: "hsl(var(--chart-3))", // orange
          backgroundColor: "hsl(var(--chart-3))",
          borderDash: [5, 5],
          tension: 0.4,
          pointRadius: 0,
          pointHitRadius: 10,
          borderWidth: 2,
        }
      ]
    }
  }, [history, forecast, anomalies])

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "hsl(var(--foreground))",
          filter: function() {
            return true;
          }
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
            // Use the rawTimes array stashed on the chart data root to parse actual full date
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
            <TrendingUp size={18} className="text-chart-3" />
            Energy Load Forecast
          </CardTitle>
          <p className="text-sm text-muted-foreground">Historical Load vs Predicted Load</p>
        </div>
      </CardHeader>
      <CardContent className="flex-1 pb-6 w-full h-[400px] mt-4">
        {(history.length === 0 && forecast.length === 0) ? (
          <div className="h-full flex items-center justify-center text-muted-foreground">
            No data available.
          </div>
        ) : (
          <Line options={options} data={chartData} />
        )}
      </CardContent>
    </Card>
  )
}

