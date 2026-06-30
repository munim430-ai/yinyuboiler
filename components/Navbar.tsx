'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Applications', href: '/applications' },
  { label: 'Specifications', href: '/specifications' },
  { label: 'About Us', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-brand-blue-dark sticky top-0 z-50 shadow-lg">
      {/* Top strip */}
      <div className="bg-brand-blue text-sm text-blue-100 py-1 px-4 hidden md:flex justify-between items-center">
        <span>Bangladesh Office: Sat–Thu, 9:00 AM – 6:00 PM (BST)</span>
        <span className="flex items-center gap-4">
          <a href="tel:+8801941646278" className="flex items-center gap-1 hover:text-white">
            <Phone size={13} /> +880 1941-646278
          </a>
          <a href="mailto:munimm247@gmail.com" className="hover:text-white">munimm247@gmail.com</a>
        </span>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.png" alt="Yinyu Boiler" width={160} height={60} className="h-12 w-auto" />
          <div className="hidden sm:block border-l border-blue-500 pl-3">
            <p className="text-white text-xs font-semibold leading-tight">Bangladesh Agent</p>
            <p className="text-green-400 text-xs leading-tight">বাংলাদেশ প্রতিনিধি</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="text-blue-100 hover:text-white hover:bg-brand-blue px-3 py-2 rounded text-sm font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <span className="text-blue-300 text-xs hidden xl:block">বাংলা</span>
          <Link
            href="/contact"
            className="bg-brand-orange hover:bg-orange-600 text-white px-4 py-2 rounded font-semibold text-sm transition-colors"
          >
            Get Quote
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="lg:hidden text-white p-2">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-brand-blue border-t border-blue-700 px-4 py-3 space-y-1">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-blue-100 hover:text-white hover:bg-brand-blue-dark px-3 py-2 rounded text-sm font-medium"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="block bg-brand-orange text-white px-3 py-2 rounded font-semibold text-sm text-center mt-2"
          >
            Get Factory-Direct Quote
          </Link>
        </div>
      )}
    </header>
  )
}
