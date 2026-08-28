import type { ReactNode } from "react"
import "./globals.css"

export const metadata = { title: "Property Management Lettings", description: "Stessa tracks rental income, expenses, documents and performance per property, producing tax-ready reports." }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
