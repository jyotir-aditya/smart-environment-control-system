
import { DashboardClient } from "@/components/dashboard-client"
import { supabase } from "@/lib/supabase"
import { SensorData } from "@/types"

export const revalidate = 0; // consistent data on server load

import { ModeToggle } from "@/components/mode-toggle"

export default async function DashboardPage() {
  const { data, error } = await supabase
    .from('sensor_data')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50)

  if (error) {
    console.error("Initial fetch error:", error)
  }

  // Transform data: Supabase returns descending (newest first). 
  // We need ascending (oldest first) for the chart history.
  // We cast to SensorData[] to ensure type safety.
  const initialData = (data || []).reverse() as SensorData[]

  return (
    <main className="min-h-screen md:h-screen md:max-h-screen bg-gradient-to-br from-background via-muted/20 to-background flex flex-col overflow-y-auto md:overflow-hidden">
      <div className="container mx-auto p-4 md:p-6 h-full flex flex-col pt-2 md:pt-0">
        <header className="flex-none flex flex-col md:flex-row md:items-center justify-between py-4 gap-4 md:gap-0">
          <div className="flex flex-col space-y-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                Smart Environment Control System
              </h1>
            </div>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <span>Smart Environment Tracker + Airflow Control</span>
              <span className="hidden md:inline text-muted-foreground/50">•</span>
              <span className="hidden md:inline">Live Sync</span>
            </p>
          </div>
          <ModeToggle />
        </header>

        <div className="flex-1 min-h-0 pb-4">
          <DashboardClient initialData={initialData} />
        </div>
      </div>
    </main>
  )
}
