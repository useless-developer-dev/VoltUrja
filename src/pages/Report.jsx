import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, History, TrendingUp } from "lucide-react"

export default function ReportPage() {
  const [history, setHistory] = useState([])
  const [forecast, setForecast] = useState([])
  const [anomalies, setAnomalies] = useState([])
  const [loading, setLoading] = useState(true)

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

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Data Report</h1>
          <p className="text-muted-foreground mt-2">Comprehensive table view of the Energy Dataset</p>
        </div>

        {loading ? (
          <div className="flex h-64 items-center justify-center text-muted-foreground">
            Loading datasets...
          </div>
        ) : (
          <div className="space-y-8">
            {/* Anomaly Data Table */}
            <Card className="bg-card border-destructive/50">
              <CardHeader className="pb-3 flex flex-row items-center gap-2 border-b border-border">
                <AlertCircle className="text-destructive h-5 w-5" />
                <CardTitle className="text-base text-destructive">Anomaly Data</CardTitle>
              </CardHeader>
              <CardContent className="pt-4 p-0">
                <div className="max-h-[300px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="sticky top-0 bg-card border-b border-border shadow-sm">
                      <tr>
                        <th className="text-left py-3 px-4 text-muted-foreground font-medium">Time</th>
                        <th className="text-left py-3 px-4 text-muted-foreground font-medium">Load (kW)</th>
                        <th className="text-left py-3 px-4 text-muted-foreground font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {anomalies.map((item, index) => (
                        <tr key={index} className="border-b border-border hover:bg-secondary/50 transition-colors">
                          <td className="py-2 px-4 text-foreground font-medium">
                            {item.time.replace("T", " ")}
                          </td>
                          <td className="py-2 px-4 text-foreground">
                            {item.load}
                          </td>
                          <td className="py-2 px-4">
                            <Badge variant="destructive" className="border-0">Anomaly Detected</Badge>
                          </td>
                        </tr>
                      ))}
                      {anomalies.length === 0 && (
                        <tr>
                          <td colSpan="3" className="py-4 text-center text-muted-foreground">No anomalies found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Forecast Data Table */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-3 flex flex-row items-center gap-2 border-b border-border">
                <TrendingUp className="text-chart-3 h-5 w-5" />
                <CardTitle className="text-base text-chart-3">Forecast Data</CardTitle>
              </CardHeader>
              <CardContent className="pt-4 p-0">
                <div className="max-h-[300px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="sticky top-0 bg-card border-b border-border shadow-sm">
                      <tr>
                        <th className="text-left py-3 px-4 text-muted-foreground font-medium">Time</th>
                        <th className="text-left py-3 px-4 text-muted-foreground font-medium">Predicted Load (kW)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {forecast.map((item, index) => (
                        <tr key={index} className="border-b border-border hover:bg-secondary/50 transition-colors">
                          <td className="py-2 px-4 text-foreground font-medium">
                            {item.time.replace("T", " ")}
                          </td>
                          <td className="py-2 px-4 text-chart-3">
                            {item.load}
                          </td>
                        </tr>
                      ))}
                      {forecast.length === 0 && (
                        <tr>
                          <td colSpan="2" className="py-4 text-center text-muted-foreground">No forecast data found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* History Data Table */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-3 flex flex-row items-center gap-2 border-b border-border">
                <History className="text-chart-1 h-5 w-5" />
                <CardTitle className="text-base text-chart-1">History Data</CardTitle>
              </CardHeader>
              <CardContent className="pt-4 p-0">
                <div className="max-h-[400px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="sticky top-0 bg-card border-b border-border shadow-sm">
                      <tr>
                        <th className="text-left py-3 px-4 text-muted-foreground font-medium tracking-wider">Time</th>
                        <th className="text-left py-3 px-4 text-muted-foreground font-medium tracking-wider">Historical Load (kW)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {history.map((item, index) => (
                        <tr key={index} className="border-b border-border hover:bg-secondary/50 transition-colors">
                          <td className="py-2 px-4 text-foreground font-medium">
                            {item.time.replace("T", " ")}
                          </td>
                          <td className="py-2 px-4 text-foreground">
                            {item.load}
                          </td>
                        </tr>
                      ))}
                      {history.length === 0 && (
                        <tr>
                          <td colSpan="2" className="py-4 text-center text-muted-foreground">No history data found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
