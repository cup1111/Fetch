import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Pet Insurance Quick Decision Tool | Vet Costs Australia | Fetch',
  description:
    "Understand your pet's likely high-cost health risks in 30 seconds. Compare pet insurance vet costs for dogs and cats in Australia before you get a quote.",
  keywords: ['pet insurance', 'vet costs Australia', 'pet insurance comparison', 'dog insurance', 'cat insurance'],
  openGraph: {
    title: 'Pet Insurance Quick Decision Tool | Fetch',
    description: "Understand your pet's likely high-cost health risks in 30 seconds — before you get a quote.",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
