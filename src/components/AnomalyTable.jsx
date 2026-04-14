import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, TrendingDown, TrendingUp } from "lucide-react"

export function AnomalyTable({ anomalies }) {
  // Sort by most recent first
  const sortedAnomalies = [...anomalies].sort((a, b) => {
    return new Date(b.timestamp) - new Date(a.timestamp)
  })

  return (
    <Card className="bg-card border-border mt-6">
      <CardHeader className="pb-3 flex flex-row items-center border-b border-border">
        <div className="flex items-center gap-2">
          <AlertCircle className="text-destructive h-5 w-5" />
          <CardTitle className="text-base">Detected Grid Anomalies</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="overflow-x-auto">
          {sortedAnomalies.length === 0 ? (
            <div className="py-6 text-center text-muted-foreground">
              No anomalies detected for the selected period.
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-muted-foreground font-medium">Warning</th>
                  <th className="text-left py-3 px-2 text-muted-foreground font-medium">Timestamp</th>
                  <th className="text-left py-3 px-2 text-muted-foreground font-medium">Load Value</th>
                  <th className="text-left py-3 px-2 text-muted-foreground font-medium">Type</th>
                </tr>
              </thead>
              <tbody>
                {sortedAnomalies.map((anomaly, index) => (
                  <tr key={index} className="border-b border-border hover:bg-secondary/50 transition-colors">
                    <td className="py-3 px-2 text-destructive">
                      <AlertCircle className="h-4 w-4" />
                    </td>
                    <td className="py-3 px-2 text-foreground font-medium">
                      {anomaly.timestamp}
                    </td>
                    <td className="py-3 px-2 text-foreground">
                      {anomaly.load} kW
                    </td>
                    <td className="py-3 px-2">
                      <Badge 
                        variant="outline" 
                        className={`border-0 gap-1 ${
                          anomaly.type === 'spike' 
                            ? 'bg-red-500/10 text-red-500' 
                            : 'bg-orange-500/10 text-orange-500'
                        }`}
                      >
                        {anomaly.type === 'spike' ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {anomaly.type.charAt(0).toUpperCase() + anomaly.type.slice(1)}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
