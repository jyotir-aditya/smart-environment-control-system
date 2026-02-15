
"use client"

import { useEffect, useState } from "react"
import { DashboardCards } from "@/components/dashboard-cards"
import { SensorChart } from "@/components/sensor-chart"
import { AirflowController } from "@/components/airflow-controller"
import { supabase } from "@/lib/supabase"
import { SensorData } from "@/types"

interface DashboardClientProps {
    initialData: SensorData[]
}

export function DashboardClient({ initialData }: DashboardClientProps) {
    const [data, setData] = useState<SensorData[]>(initialData)

    // Latest reading is the last item in the ascending sorted array.
    const latest = data.length > 0 ? data[data.length - 1] : null
    const prev = data.length > 1 ? data[data.length - 2] : null

    useEffect(() => {
        const fetchData = async () => {
            // Fetch latest 50 rows via Supabase client
            const { data: newData, error } = await supabase
                .from('sensor_data')
                .select('*')
                .order('created_at', { ascending: false })
                .limit(50)

            if (newData && !error) {
                // Sort ascending for time-series chart
                // Since we fetched descending (latest first), we need to reverse
                const sorted = [...newData].reverse()
                setData(sorted)
            }
        }

        // Poll every 5 seconds
        const interval = setInterval(fetchData, 3000)

        // Cleanup interval on unmount
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="flex flex-col md:h-full w-full animate-in fade-in duration-500 gap-6 pb-8 md:pb-0">
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 shrink-0">
                <div className="lg:col-span-2">
                    <DashboardCards data={latest} prevData={prev} />
                </div>
                <div className="h-auto md:h-full">
                    <AirflowController />
                </div>
            </div>

            <div className="h-[400px] md:h-auto md:flex-1 w-full min-h-0 overflow-hidden rounded-xl border bg-card/40 backdrop-blur-sm shadow-sm md:border-0 md:bg-transparent md:shadow-none relative">
                <SensorChart data={data} />
            </div>
        </div>
    )
}
