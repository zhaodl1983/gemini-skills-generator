import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'sonner'

export const metadata: Metadata = {
  title: 'Skill Builder Pro',
  description: 'Minimalist tool for Gemini CLI Agent Skills',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh">
      <body>
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  )
}
