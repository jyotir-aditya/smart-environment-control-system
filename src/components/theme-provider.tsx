
"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

// If the type import fails, use inference:
// type ThemeProviderProps = React.ComponentProps<typeof NextThemesProvider>

export function ThemeProvider({ children, ...props }: React.ComponentProps<typeof NextThemesProvider>) {
    return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
