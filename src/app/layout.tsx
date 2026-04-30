import type { Metadata } from 'next'
import { ThemeProvider } from 'next-themes'
import { LanguageProvider } from '@/lib/language-context'
import './globals.css'

export const metadata: Metadata = {
  title: 'AmeriSpeak | École d\'Anglais à Madagascar',
  description: 'École d\'anglais certifiée à Antananarivo. Formations débutant, intermédiaire, avancé, business et IELTS.',
  keywords: 'anglais, école, madagascar, formation, IELTS, TOEFL, business english',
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
