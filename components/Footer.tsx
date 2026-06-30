import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const products = [
  'Steam Boilers (Gas/Oil)',
  'Hot Water Boilers',
  'Thermal Oil Heaters',
  'Biomass Boilers',
  'Electric Boilers',
  'Pressure Vessels',
]

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Applications', href: '/applications' },
  { label: 'Specifications', href: '/specifications' },
  { label: 'About Us', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-brand-blue-dark text-blue-100">
      {/* Top CTA band */}
      <div className="bg-brand-green py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-white text-xl font-bold">Ready for a Factory-Direct Quote?</h3>
            <p className="text-green-100 text-sm mt-1">Get boiler pricing direct from Taikang, Henan — delivered to your factory in Bangladesh.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/contact" className="bg-white text-brand-green px-6 py-3 rounded font-bold hover:bg-green-50 transition-colors">
              Request Quote
            </Link>
            <a href="https://wa.me/8801941646278" className="bg-brand-orange text-white px-6 py-3 rounded font-bold hover:bg-orange-600 transition-colors">
              WhatsApp Now
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <Image src="/logo.png" alt="Yinyu Boiler" width={150} height={56} className="h-12 w-auto mb-4 brightness-200" />
          <p className="text-sm leading-relaxed text-blue-200">
            Bangladesh&apos;s trusted import agent for Class A Chinese industrial boilers.
            From procurement to Boiler Board registration and commissioning.
          </p>
          <div className="mt-4">
            <p className="text-brand-green font-semibold text-sm">Manufacturer Partner:</p>
            <p className="text-sm text-blue-200">Yinyu Boiler Co., Ltd.</p>
            <p className="text-xs text-blue-300">Taikang, Henan Province, China</p>
          </div>
        </div>

        {/* Products */}
        <div>
          <h4 className="text-white font-semibold mb-4 border-b border-blue-700 pb-2">Our Products</h4>
          <ul className="space-y-2">
            {products.map(p => (
              <li key={p}>
                <Link href="/products" className="text-sm text-blue-200 hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-brand-green">›</span> {p}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4 border-b border-blue-700 pb-2">Quick Links</h4>
          <ul className="space-y-2">
            {quickLinks.map(l => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-blue-200 hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-brand-green">›</span> {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4 border-b border-blue-700 pb-2">Bangladesh Office</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin size={16} className="text-brand-green mt-0.5 shrink-0" />
              <span className="text-blue-200">Dhaka, Bangladesh</span>
            </li>
            <li className="flex gap-3">
              <Phone size={16} className="text-brand-green mt-0.5 shrink-0" />
              <div>
                <a href="tel:+8801941646278" className="text-blue-200 hover:text-white block">+880 1941-646278</a>
                <a href="https://wa.me/8801941646278" className="text-green-400 hover:text-green-300 text-xs">WhatsApp available</a>
              </div>
            </li>
            <li className="flex gap-3">
              <Mail size={16} className="text-brand-green mt-0.5 shrink-0" />
              <a href="mailto:munimm247@gmail.com" className="text-blue-200 hover:text-white">munimm247@gmail.com</a>
            </li>
            <li className="flex gap-3">
              <Clock size={16} className="text-brand-green mt-0.5 shrink-0" />
              <span className="text-blue-200">Sat–Thu, 9:00 AM – 6:00 PM BST</span>
            </li>
          </ul>
          <div className="mt-4 bg-blue-900 rounded p-3 text-xs text-blue-200">
            <p className="font-semibold text-white">WeChat ID:</p>
            <p>hasibul_munim</p>
            <p className="text-xs mt-1 text-blue-300">For direct factory chat</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-blue-800 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-blue-400">
          <p>© {new Date().getFullYear()} Yinyu Boiler Bangladesh. All rights reserved.</p>
          <p>Bangladesh Indentor & Import Agent for Yinyu Boiler Co., Ltd., China</p>
        </div>
      </div>
    </footer>
  )
}
