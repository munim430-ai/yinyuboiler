'use client'
import { useState } from 'react'
import type { Metadata } from 'next'
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react'

const factoryTypes = [
  'RMG / Garments Factory',
  'Textile Mill',
  'Dyeing & Finishing Unit',
  'Food Processing Plant',
  'Pharmaceutical Factory',
  'Paper & Packaging Mill',
  'Chemical Plant',
  'Hotel / Hospital',
  'Other',
]

const fuelTypes = ['Natural Gas', 'Diesel', 'Dual-Fuel (Gas + Diesel)', 'Biomass (Rice Husk)', 'Biomass (Wood Pellet)', 'Electric', 'Not Sure']

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '', company: '', factoryType: '', capacity: '', fuel: '', phone: '', email: '', message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, send to backend / form service
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-brand-blue-dark text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-brand-green text-sm font-semibold uppercase tracking-widest mb-3">Get in Touch</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Request a Factory-Direct Quote</h1>
          <p className="text-blue-200 text-lg">
            Tell us your requirements. Our team responds within 2 business hours.
            Direct access to Yinyu factory engineers via WeChat.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-3 gap-12">
        {/* Form */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-extrabold text-brand-blue mb-6">Quote Request Form</h2>

          {submitted ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Send className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-green-800 mb-2">Enquiry Received!</h3>
              <p className="text-green-700 mb-4">Thank you, {form.name}. We will get back to you within 2 business hours.</p>
              <p className="text-sm text-green-600">
                For faster response, WhatsApp us at{' '}
                <a href="https://wa.me/8801941646278" className="font-bold underline">+880 1941-646278</a>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                  <input
                    type="text" required
                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Md. Abdur Rahman"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Company / Factory Name *</label>
                  <input
                    type="text" required
                    value={form.company} onChange={e => setForm({ ...form, company: e.target.value })}
                    placeholder="ABC Textile Mills Ltd."
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Factory Type *</label>
                  <select
                    required value={form.factoryType}
                    onChange={e => setForm({ ...form, factoryType: e.target.value })}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-blue bg-white"
                  >
                    <option value="">Select factory type</option>
                    {factoryTypes.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Required Capacity *</label>
                  <input
                    type="text" required
                    value={form.capacity} onChange={e => setForm({ ...form, capacity: e.target.value })}
                    placeholder="e.g. 1 TPH, 500 kg/hr, 2 TPH"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Fuel Preference *</label>
                <div className="flex flex-wrap gap-2">
                  {fuelTypes.map(f => (
                    <button
                      type="button" key={f}
                      onClick={() => setForm({ ...form, fuel: f })}
                      className={`px-3 py-1.5 rounded-full border text-sm transition-colors ${form.fuel === f ? 'bg-brand-blue text-white border-brand-blue' : 'border-gray-200 text-gray-600 hover:border-brand-blue'}`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone / WhatsApp *</label>
                  <input
                    type="tel" required
                    value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                    placeholder="+880 1XXX-XXXXXX"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Additional Requirements</label>
                <textarea
                  rows={4}
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Any specific requirements: pressure (bar), fuel consumption limit, site location, installation date, budget range, Boiler Board registration needed, etc."
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-orange hover:bg-orange-600 text-white py-4 rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-2"
              >
                <Send size={18} /> Send Quote Request
              </button>
              <p className="text-xs text-gray-400 text-center">
                We respond within 2 business hours. Your information is kept confidential.
              </p>
            </form>
          )}
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <div className="bg-brand-blue text-white rounded-2xl p-7">
            <h3 className="font-bold text-lg mb-5">Bangladesh Office</h3>
            <div className="space-y-4 text-sm">
              <div className="flex gap-3">
                <MapPin size={18} className="text-brand-green shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Office Address</p>
                  <p className="text-blue-200">Dhaka, Bangladesh</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone size={18} className="text-brand-green shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Phone / WhatsApp</p>
                  <a href="tel:+8801941646278" className="text-blue-200 hover:text-white">+880 1941-646278</a>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail size={18} className="text-brand-green shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Email</p>
                  <a href="mailto:munimm247@gmail.com" className="text-blue-200 hover:text-white">munimm247@gmail.com</a>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock size={18} className="text-brand-green shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Office Hours</p>
                  <p className="text-blue-200">Saturday – Thursday</p>
                  <p className="text-blue-200">9:00 AM – 6:00 PM (BST)</p>
                </div>
              </div>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/8801941646278?text=Hello%2C%20I%20need%20a%20quote%20for%20an%20industrial%20boiler."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-green-500 hover:bg-green-600 text-white rounded-2xl p-6 transition-colors"
          >
            <MessageCircle size={32} />
            <div>
              <p className="font-bold">Chat on WhatsApp</p>
              <p className="text-green-100 text-sm">Fastest way to get a quote</p>
            </div>
          </a>

          {/* WeChat */}
          <div className="bg-gray-800 text-white rounded-2xl p-6">
            <h4 className="font-bold mb-3">WeChat — Factory Direct</h4>
            <div className="bg-white rounded-lg p-4 flex items-center justify-center mb-3">
              <div className="text-center">
                <div className="w-32 h-32 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">
                  WeChat QR Code
                  <br />
                  (Scan to add)
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-300">WeChat ID: <span className="font-bold text-white">hasibul_munim</span></p>
            <p className="text-xs text-gray-400 mt-1">Direct access to Yinyu factory engineers in China</p>
          </div>

          {/* Manufacturer */}
          <div className="bg-brand-light border border-gray-200 rounded-2xl p-6 text-sm">
            <h4 className="font-bold text-brand-blue mb-2">Our Manufacturer</h4>
            <p className="text-gray-600">Yinyu Boiler Co., Ltd.</p>
            <p className="text-gray-500 text-xs">Taikang Industrial Zone</p>
            <p className="text-gray-500 text-xs">Henan Province, China</p>
            <p className="text-gray-500 text-xs mt-2">Class A Boiler Manufacturing License</p>
          </div>
        </div>
      </div>
    </div>
  )
}
