import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Lato } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ subsets: ["latin"], variable: '--font-heading' });
const lato = Lato({ subsets: ["latin"], weight: ['400', '700'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'ARVI EXIM - Premium Millets Supplier',
  description: 'High-quality semi-polished millets supplier based in Chennai, India. Premium agricultural products for wholesale and retail.',
  keywords: 'millets, semi-polished, agriculture, exim, supplier, Chennai',
  generator: 'BKB Incorporation',
  icons: {
    icon: '/images/arvi-logo1.png',
    shortcut: '/images/arvi-logo1.png',
    apple: '/images/arvi-logo1.png',
  },
  openGraph: {
    title: 'ARVI EXIM - Premium Millets Supplier',
    description: 'High-quality semi-polished millets supplier',
    type: 'website',
  }
}

export const viewport: Viewport = {
  themeColor: '#7a5c3b',
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
