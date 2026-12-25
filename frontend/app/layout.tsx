import type { Metadata, Viewport } from 'next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

export const metadata: Metadata = {
  title: 'EveryCli : Describe the task. Get the command.',
  description: 'EveryCli is a local, privacy-first command-line assistant powered by a native Rust daemon and on-device semantic search.',
  keywords: ['everycli', 'natural language cli', 'git assistant', 'docker assistant', 'developer documentation'],
  authors: [{ name: 'EveryCli' }],
  creator: 'EveryCli',
  publisher: 'EveryCli',
  icons: {
    icon: [
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon.png', type: 'image/png' },
    ],
    shortcut: '/favicon-32.png',
    apple: '/icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'EveryCli : Describe the task. Get the command.',
    description: 'A local, privacy-first command-line assistant with native Rust and on-device semantic search.',
    siteName: 'EveryCli',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EveryCli : Describe the task. Get the command.',
    description: 'A local, privacy-first command-line assistant with native Rust and on-device semantic search.',
  },
}

export const viewport: Viewport = {
  themeColor: '#0B0B0D',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="relative min-h-screen antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <div className="relative z-10">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  )
}
