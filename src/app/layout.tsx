import type { Metadata } from 'next'
import { ThemeProvider } from 'next-themes'
import { LanguageProvider } from '@/lib/language-context'
import './globals.css'

export const metadata: Metadata = {
  title: 'Providence Academy | École d\'anglais — Antananarivo',
  description:
    'École d\'anglais et programmes bilingues à Antananarivo. Formations adultes, certifications et petite enfance.',
  keywords: 'anglais, école, Madagascar, formation, IELTS, TOEFL, business english, Providence Academy',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="grain">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
