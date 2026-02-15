
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SensorData } from "@/types"
import {
    Area,
    AreaChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    CartesianGrid,
    Legend,
    ReferenceLine
} from "recharts"
import { format, parseISO } from "date-fns"

interface SensorChartProps {
    data: SensorData[]
}

export function SensorChart({ data }: SensorChartProps) {
    // If data is uniform, we need to adjust the domain to show variation
    const temperatures = data.map(d => d.temperature);
    const humidities = data.map(d => d.humidity);

    const minTemp = Math.min(...temperatures);
    const maxTemp = Math.max(...temperatures);
    const minHum = Math.min(...humidities);
    const maxHum = Math.max(...humidities);

    // Create a slight buffer around min/max so lines aren't at the very edge
    // If min === max, expand range slightly to avoid flat line filling whole chart
    const tempDomain = [minTemp === maxTemp ? minTemp - 1 : 'auto', maxTemp === minTemp ? maxTemp + 1 : 'auto'];
    const humDomain = [minHum === maxHum ? minHum - 5 : 'auto', maxHum === minHum ? maxHum + 5 : 'auto'];

    return (
        <Card className="col-span-4 rounded-xl shadow-lg border-0 bg-transparent dark:bg-card/40 backdrop-blur-sm ring-1 ring-white/10 overflow-hidden flex flex-col h-full">
            <CardHeader className="border-b border-border/50 bg-muted/20 pb-0 shrink-0">
                <div className="flex items-center gap-2">
                    <div>
                        <CardTitle className="text-lg font-semibold tracking-tight">Environmental Trends</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">Real-time fluctuations over time</p>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-0 flex-1 min-h-0">
                <div className="h-full w-full p-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorHum" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" className="stroke-muted/20" vertical={false} />
                            <XAxis
                                dataKey="created_at"
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                minTickGap={30}
                                tickFormatter={(value) => {
                                    if (typeof value !== "string") return ""
                                    try {
                                        return format(parseISO(value), "HH:mm")
                                    } catch (e) {
                                        return value
                                    }
                                }}
                                dy={10}
                            />
                            <YAxis
                                yAxisId="left"
                                stroke="#f97316"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `${value}°`}
                                domain={['auto', 'auto']}
                                width={40}
                            />
                            <YAxis
                                yAxisId="right"
                                orientation="right"
                                stroke="#3b82f6"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `${value}%`}
                                domain={['auto', 'auto']}
                                width={40}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                                    borderRadius: "8px",
                                    border: "none",
                                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)"
                                }}
                                content={({ active, payload, label }) => {
                                    if (active && payload && payload.length) {
                                        const timeLabel = typeof label === "string" ? label : ""
                                        return (
                                            <div className="rounded-xl border bg-popover/95 backdrop-blur-sm p-3 shadow-xl ring-1 ring-border">
                                                <div className="mb-2 border-b border-border/50 pb-2">
                                                    <span className="text-[0.70rem] uppercase text-muted-foreground font-semibold tracking-wider">
                                                        {timeLabel ? format(parseISO(timeLabel), "PP p") : "--"}
                                                    </span>
                                                </div>
                                                <div className="grid gap-2">
                                                    {payload.map((entry) => (
                                                        <div key={entry.name} className="flex items-center justify-between gap-4">
                                                            <div className="flex items-center gap-2">
                                                                <div
                                                                    className="h-2 w-2 rounded-full shadow-[0_0_8px]"
                                                                    style={{
                                                                        backgroundColor: entry.color,
                                                                        boxShadow: `0 0 8px ${entry.color}`
                                                                    }}
                                                                />
                                                                <span className="text-xs font-medium text-muted-foreground">
                                                                    {entry.name}
                                                                </span>
                                                            </div>
                                                            <span className="font-bold text-sm tabular-nums" style={{ color: entry.color }}>
                                                                {Number(entry.value).toFixed(1)}
                                                                {entry.name?.toString().includes('Temperature') ? '°C' : '%'}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )
                                    }
                                    return null
                                }}
                            />
                            <Legend
                                verticalAlign="bottom"
                                height={20}
                                iconType="square"
                            />
                            <Area
                                yAxisId="left"
                                type="monotone"
                                dataKey="temperature"
                                stroke="#f97316"
                                fillOpacity={1}
                                fill="url(#colorTemp)"
                                strokeWidth={2}
                                name="Temperature"
                                animationDuration={1000}
                            />
                            <Area
                                yAxisId="right"
                                type="monotone"
                                dataKey="humidity"
                                stroke="#3b82f6"
                                fillOpacity={1}
                                fill="url(#colorHum)"
                                strokeWidth={2}
                                name="Humidity"
                                animationDuration={1000}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
