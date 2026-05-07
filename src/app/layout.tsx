import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Hyvaroo Labs — Engineering High-Value Digital Experiences',
  description: 'We help startups and modern businesses build scalable, high-performance products with premium user experiences.',
  keywords: ['software house', 'startup', 'web development', 'SaaS', 'React', 'Next.js'],
  openGraph: {
    title: 'Hyvaroo Labs',
    description: 'Engineering High-Value Digital Experiences',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
