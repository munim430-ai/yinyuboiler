import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export const metadata: Metadata = {
  title: 'Industrial Steam Boilers Bangladesh | Chinese Boiler Import Agent | Gas, Diesel, Biomass',
  description: "Bangladesh's direct source for Class A Chinese steam boilers, hot water boilers, and thermal oil heaters. Boiler Board registration support. Factory-direct pricing from Yinyu Boiler.",
  keywords: 'boiler price Bangladesh, steam boiler supplier Dhaka, gas boiler RMG, biomass boiler Bangladesh, Chinese boiler import, boiler installation Bangladesh, Yinyu boiler agent, boiler board Bangladesh',
  openGraph: {
    title: 'Yinyu Boiler Bangladesh — Trusted Chinese Boiler Partner',
    description: 'Class A Chinese manufacturing. Bangladesh local support. Boiler Board compliant.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="bd-banner" />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
