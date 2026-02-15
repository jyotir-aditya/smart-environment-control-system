
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wind, CircleDashed, Circle, Loader2 } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { cn } from "@/lib/utils"

export function AirflowController() {
    const [loading, setLoading] = useState<number | null>(null)
    const [currentAngle, setCurrentAngle] = useState<number | null>(0) // Default to closed or fetch from DB if possible

    const handleControl = async (angle: number) => {
        if (loading !== null) return
        try {
            setLoading(angle)
            const { error } = await supabase
                .from("device_commands")
                .insert({ servo_angle: angle })

            if (error) {
                console.error('Error sending command:', error)
                alert("Failed to send command. Please check connection.")
            } else {
                setCurrentAngle(angle)
            }
        } catch (err) {
            console.error('Failed to send command:', err)
        } finally {
            setLoading(null)
        }
    }

    return (
        <Card className="rounded-xl border-none shadow-lg bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-md ring-1 ring-indigo-500/20 h-full flex flex-col justify-center">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                    <Wind className="h-4 w-4 text-indigo-500" />
                    Smart Airflow Control
                </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-2">
                <Button
                    variant={currentAngle === 0 ? "default" : "outline"}
                    className={cn(
                        "h-16 flex flex-col gap-1 transition-all relative overflow-hidden",
                        currentAngle === 0 ? "bg-indigo-600 hover:bg-indigo-700 border-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.5)]" : "hover:border-indigo-500/50 hover:bg-indigo-500/10"
                    )}
                    onClick={() => handleControl(0)}
                    disabled={loading !== null}
                >
                    {loading === 0 ? <Loader2 className="h-5 w-5 animate-spin" /> : <Circle className="h-5 w-5" />}
                    <span className="text-xs font-semibold">CLOSE</span>
                </Button>

                <Button
                    variant={currentAngle === 90 ? "default" : "outline"}
                    className={cn(
                        "h-16 flex flex-col gap-1 transition-all relative overflow-hidden",
                        currentAngle === 90 ? "bg-indigo-600 hover:bg-indigo-700 border-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.5)]" : "hover:border-indigo-500/50 hover:bg-indigo-500/10"
                    )}
                    onClick={() => handleControl(90)}
                    disabled={loading !== null}
                >
                    {loading === 90 ? <Loader2 className="h-5 w-5 animate-spin" /> : <CircleDashed className="h-5 w-5" />}
                    <span className="text-xs font-semibold">HALF</span>
                </Button>

                <Button
                    variant={currentAngle === 180 ? "default" : "outline"}
                    className={cn(
                        "h-16 flex flex-col gap-1 transition-all relative overflow-hidden",
                        currentAngle === 180 ? "bg-indigo-600 hover:bg-indigo-700 border-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.5)]" : "hover:border-indigo-500/50 hover:bg-indigo-500/10"
                    )}
                    onClick={() => handleControl(180)}
                    disabled={loading !== null}
                >
                    {loading === 180 ? <Loader2 className="h-5 w-5 animate-spin" /> : <Wind className="h-5 w-5" />}
                    <span className="text-xs font-semibold">OPEN</span>
                </Button>
            </CardContent>
        </Card>
    )
}
