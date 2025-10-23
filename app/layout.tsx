import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { LanguageProvider } from "@/lib/language-context"
import { Suspense } from "react"
import { ConditionalLayout } from "@/components/conditional-layout"

export const metadata: Metadata = {
  title: "CubaHomelike - Descubre la auténtica Cuba",
  description: "Alojamientos únicos, experiencias inolvidables y transporte confiable en Cuba",
  generator: "cubahomelike",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <LanguageProvider>
            <ConditionalLayout>{children}</ConditionalLayout>
          </LanguageProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
