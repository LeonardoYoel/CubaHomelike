"use client"

import type React from "react"

import { usePathname } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  // Rutas donde NO queremos mostrar Header y Footer
  const authRoutes = ["/login", "/register"]
  const isAuthRoute = authRoutes.some((route) => pathname?.startsWith(route))

  if (isAuthRoute) {
    return <>{children}</>
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
