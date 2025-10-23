import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "CubaHomelike - Autenticación",
  description: "Inicia sesión o regístrate en CubaHomelike",
  generator: "cubahomelike",
}

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <>{children}</>
}
