import type { Metadata } from 'next'
import { Playfair_Display, Lato } from 'next/font/google'
import './globals.css'
import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '600', '700', '900'],
})

const lato = Lato({
  subsets: ['latin'],
  variable: '--font-lato',
  display: 'swap',
  weight: ['300', '400', '700', '900'],
})

export const metadata: Metadata = {
  title: 'La Piazza Ristorante | Authentic Italian Restaurant in London, Ontario',
  description:
    'Family-friendly Italian restaurant in downtown London, Ontario. Serving authentic Italian cuisine — pasta, pizza, espresso, and more. Lunch & dinner menus. Book your table today!',
  keywords: [
    'Italian restaurant London Ontario',
    'authentic Italian food London ON',
    'pasta pizza London Ontario',
    'family restaurant downtown London',
    'business lunch London Ontario',
    'Italian coffee espresso London ON',
    'La Piazza Ristorante',
    'Italian dining London Ontario Canada',
  ],
  openGraph: {
    title: 'La Piazza Ristorante | London, Ontario',
    description:
      'Authentic Italian cuisine in the heart of downtown London, Ontario. Family-friendly, business lunches, and romantic dinners.',
    locale: 'en_CA',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body className="bg-background text-text-dark font-lato antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
