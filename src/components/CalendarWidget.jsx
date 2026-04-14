import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, XCircle } from "lucide-react"

export function CalendarWidget({ selectedDate, onSelectDate }) {

  const [currentViewDate, setCurrentViewDate] = useState(new Date(2024, 0, 1))

  useEffect(() => {
    if (selectedDate) {
      setCurrentViewDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1))
    }
  }, [selectedDate])

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const daysInMonth = getDaysInMonth(currentViewDate)
  const firstDay = getFirstDayOfMonth(currentViewDate)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i)

  const previousMonth = () => {
    setCurrentViewDate(new Date(currentViewDate.getFullYear(), currentViewDate.getMonth() - 1))
  }

  const nextMonth = () => {
    setCurrentViewDate(new Date(currentViewDate.getFullYear(), currentViewDate.getMonth() + 1))
  }

  const handleDayClick = (day) => {
    const clickedDate = new Date(currentViewDate.getFullYear(), currentViewDate.getMonth(), day)
    
    // Toggle off if same date clicked
    if (selectedDate && 
        selectedDate.getDate() === day && 
        selectedDate.getMonth() === currentViewDate.getMonth() && 
        selectedDate.getFullYear() === currentViewDate.getFullYear()) {
      onSelectDate(null)
    } else {
      onSelectDate(clickedDate)
    }
  }

  const clearFilter = () => {
    onSelectDate(null)
  }

  const monthName = currentViewDate.toLocaleString("default", { month: "long", year: "numeric" })

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            Calendar Filter
            {selectedDate && (
              <button 
                onClick={clearFilter} 
                className="text-muted-foreground hover:text-destructive transition-colors"
                title="Clear filter"
              >
                <XCircle size={16} />
              </button>
            )}
          </CardTitle>
          <div className="flex gap-2">
            <button onClick={previousMonth} className="p-1 hover:bg-sidebar-accent rounded transition-colors">
              <ChevronLeft size={18} className="text-foreground" />
            </button>
            <button onClick={nextMonth} className="p-1 hover:bg-sidebar-accent rounded transition-colors">
              <ChevronRight size={18} className="text-foreground" />
            </button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-1">{monthName}</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {/* Day headers */}
          <div className="grid grid-cols-7 gap-1">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="text-center text-xs font-semibold text-muted-foreground py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar days */}
          <div className="grid grid-cols-7 gap-1">
            {emptyDays.map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}
            {days.map((day) => {
              const isSelected = selectedDate &&
                day === selectedDate.getDate() &&
                currentViewDate.getMonth() === selectedDate.getMonth() &&
                currentViewDate.getFullYear() === selectedDate.getFullYear()

              const isToday = !selectedDate &&
                day === new Date().getDate() &&
                currentViewDate.getMonth() === new Date().getMonth() &&
                currentViewDate.getFullYear() === new Date().getFullYear()

              return (
                <button
                  key={day}
                  onClick={() => handleDayClick(day)}
                  className={`aspect-square rounded text-sm font-medium transition-colors ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : isToday
                      ? "bg-sidebar-primary text-sidebar-primary-foreground opacity-70"
                      : "hover:bg-sidebar-accent text-foreground"
                  }`}
                >
                  {day}
                </button>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
