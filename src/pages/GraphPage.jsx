import { useState, useEffect, useMemo } from "react"
import { DashboardLayout } from "@/components/DashboardLayout"
import { EnergyHistoryChart } from "@/components/EnergyHistoryChart"
import { ForecastChart } from "@/components/ForecastChart"
import { AnomalyChart } from "@/components/AnomalyChart"
import { CalendarWidget } from "@/components/CalendarWidget"
import { format } from "date-fns"

export default function GraphPage() {
  const [history, setHistory] = useState([])
  const [forecast, setForecast] = useState([])
  const [anomalies, setAnomalies] = useState([])
  const [loading, setLoading] = useState(true)

  const [selectedDate, setSelectedDate] = useState(null)

  useEffect(() => {
    fetch("/energy_data.json")
      .then((res) => res.json())
      .then((json) => {
        setHistory(json.history || [])
        setForecast(json.forecast || [])
        setAnomalies(json.anomalies || json.anomaly || [])
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching energy_data.json:", error)
        setLoading(false)
      })
  }, [])

  const filteredHistory = useMemo(() => {
    if (!selectedDate) return history
    const targetDateStr = format(selectedDate, "yyyy-MM-dd")
    return history.filter(item => item.time.startsWith(targetDateStr))
  }, [history, selectedDate])

  const filteredForecast = useMemo(() => {
    if (!selectedDate) return forecast
    const targetDateStr = format(selectedDate, "yyyy-MM-dd")
    return forecast.filter(item => item.time.startsWith(targetDateStr))
  }, [forecast, selectedDate])

  const filteredAnomalies = useMemo(() => {
    if (!selectedDate) return anomalies
    const targetDateStr = format(selectedDate, "yyyy-MM-dd")
    return anomalies.filter(item => item.time.startsWith(targetDateStr))
  }, [anomalies, selectedDate])

  const displayDateText = selectedDate 
    ? `Energy Data for: ${format(selectedDate, "dd MMMM yyyy")}`
    : "Visual representation of energy load history, forecast, and anomalies."

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Graph Overview</h1>
          <p className="text-muted-foreground mt-2 font-medium">{displayDateText}</p>
        </div>

        {loading ? (
          <div className="flex h-64 items-center justify-center text-muted-foreground">
            Loading charts from energy_data.json...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-3 flex flex-col gap-6">
              <EnergyHistoryChart history={filteredHistory} />
              <ForecastChart history={filteredHistory} forecast={filteredForecast} anomalies={filteredAnomalies} />
              <AnomalyChart history={filteredHistory} anomalies={filteredAnomalies} />
            </div>
            <div className="md:col-span-1">
              <div className="sticky top-6">
                <CalendarWidget selectedDate={selectedDate} onSelectDate={setSelectedDate} />
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

