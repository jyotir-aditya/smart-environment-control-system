
import { Card, CardContent } from "@/components/ui/card"
import { SensorData } from "@/types"
import { Thermometer, Droplets, TrendingUp, TrendingDown } from "lucide-react"

interface DashboardCardsProps {
    data: SensorData | null
    prevData?: SensorData | null // Pass previous data point for trend calculation
}

export function DashboardCards({ data, prevData }: DashboardCardsProps) {
    if (!data) {
        return (
            <div className="grid gap-4 md:grid-cols-2 h-full">
                <Card className="h-full animate-pulse bg-muted/50 rounded-xl" />
                <Card className="h-full animate-pulse bg-muted/50 rounded-xl" />
            </div>
        )
    }

    // Calculate trends
    const tempTrend = prevData ? data.temperature - prevData.temperature : 0;
    const humTrend = prevData ? data.humidity - prevData.humidity : 0;

    return (
        <div className="grid gap-4 md:grid-cols-2 h-full">
            <Card className="rounded-xl border-none shadow-lg bg-gradient-to-br from-orange-500/10 to-orange-500/5 backdrop-blur-md ring-1 ring-orange-500/20 overflow-hidden relative group hover:ring-orange-500/40 transition-all duration-300">
                <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/10 rounded-full blur-3xl -mr-12 -mt-12 group-hover:bg-orange-500/20 transition-all" />
                <CardContent className="p-4 flex w-full">
                    <div className="w-full">
                        <div className="flex w-full justify-between"><p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Temperature</p>
                             {tempTrend !== 0 && (
                            <div className={`flex items-center text-xs font-medium ${tempTrend > 0 ? 'text-red-500' : 'text-green-500'}`}>
                                {tempTrend > 0 ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                                {Math.abs(tempTrend).toFixed(1)}°
                            </div>
                        )}
                        </div>
                        <div className="flex items-baseline mt-1">
                            <span className="text-3xl font-bold tracking-tight text-foreground">
                                {data.temperature.toFixed(1)}
                            </span>
                            <span className="text-lg font-normal text-muted-foreground ml-1">°C</span>
                        </div>
                        <div className="h-1 w-full bg-orange-500/20 rounded-full mt-2 overflow-hidden">
                            <div
                                className="h-full bg-orange-500 rounded-full transition-all duration-500"
                                style={{ width: `${Math.min(Math.max((data.temperature + 20) / 60 * 100, 0), 100)}%` }} // -20 to 40 degree range roughly
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="rounded-xl border-none shadow-lg bg-gradient-to-br from-blue-500/10 to-blue-500/5 backdrop-blur-md ring-1 ring-blue-500/20 overflow-hidden relative group hover:ring-blue-500/40 transition-all duration-300">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-3xl -mr-12 -mt-12 group-hover:bg-blue-500/20 transition-all" />
                <CardContent className="p-4 flex flex-col justify-between h-full">
                    <div>
                        <div className="flex items-center justify-between">
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Humidity</p>
                            {humTrend !== 0 && (
                            <div className={`flex items-center text-xs font-medium ${humTrend > 0 ? 'text-blue-600' : 'text-blue-400'}`}>
                                {humTrend > 0 ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                                {Math.abs(humTrend).toFixed(1)}%
                            </div>
                        )}
                        </div>
                        <div className="flex items-baseline mt-1">
                            <span className="text-3xl font-bold tracking-tight text-foreground">
                                {data.humidity.toFixed(1)}
                            </span>
                            <span className="text-lg font-normal text-muted-foreground ml-1">%</span>
                        </div>
                        <div className="h-1 w-full bg-blue-500/20 rounded-full mt-2 overflow-hidden">
                            <div
                                className="h-full bg-blue-500 rounded-full transition-all duration-500"
                                style={{ width: `${Math.min(Math.max(data.humidity, 0), 100)}%` }}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
