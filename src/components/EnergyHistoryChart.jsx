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
  Filler
} from "chart.js"
import { Line } from "react-chartjs-2"
import { Activity } from "lucide-react"
import { format } from "date-fns"

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

export function EnergyHistoryChart({ history }) {
  const chartData = useMemo(() => {
    return {
      labels: history.map(item => format(new Date(item.time), "dd MMM HH:mm")),
      datasets: [
        {
          label: "Historical Load",
          data: history.map(item => item.load),
          borderColor: "hsl(var(--chart-1))", // blue solid line
          backgroundColor: (context) => {
            const ctx = context.chart.ctx
            const gradient = ctx.createLinearGradient(0, 0, 0, 400)
            gradient.addColorStop(0, "hsla(220, 100%, 50%, 0.3)")
            gradient.addColorStop(1, "hsla(220, 100%, 50%, 0)")
            return gradient
          },
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          pointHitRadius: 10,
          borderWidth: 2,
        }
      ]
    }
  }, [history])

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
            const fullDate = new Date(history[dataIndex].time)
            return `Time: ${format(fullDate, "dd MMM yyyy HH:mm")}`
          },
          label: (context) => {
            return `Load: ${context.parsed.y.toLocaleString()} MW`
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
            <Activity size={18} className="text-chart-1" />
            Historical Energy Load
          </CardTitle>
          <p className="text-sm text-muted-foreground">Past energy load consumption values</p>
        </div>
      </CardHeader>
      <CardContent className="flex-1 pb-6 w-full h-[350px] mt-4">
        {history.length === 0 ? (
          <div className="h-full flex items-center justify-center text-muted-foreground">
            No historical data available.
          </div>
        ) : (
          <Line options={options} data={chartData} />
        )}
      </CardContent>
    </Card>
  )
}

