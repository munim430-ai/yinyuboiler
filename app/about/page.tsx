import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Shield, Award, Users, Globe, CheckCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us | Bangladesh Boiler Import Agent | Yinyu Boiler BD',
  description: 'Learn about our role as Bangladesh\'s exclusive import agent for Yinyu Boiler Co., Ltd. — Class A Chinese manufacturer in Taikang, Henan Province.',
}

const milestones = [
  { year: '2018', event: 'Established as Bangladesh indentor for Chinese industrial boilers' },
  { year: '2019', event: 'First shipment — 3 units to Gazipur textile cluster' },
  { year: '2020', event: 'Signed exclusive partnership with Yinyu Boiler Co., Ltd.' },
  { year: '2021', event: 'Expanded to biomass & thermal oil product range' },
  { year: '2022', event: '100+ units milestone — units in RMG, textile & food sectors' },
  { year: '2023', event: 'Launched annual maintenance contract (AMC) service' },
  { year: '2024', event: '200+ units installed across Bangladesh industries' },
]

const team = [
  { name: 'Hasibul Munim', role: 'Managing Director & Chief Boiler Advisor', desc: 'Technical background in mechanical engineering with 10+ years in industrial equipment procurement.' },
  { name: 'Technical Team', role: 'Boiler Engineers & Commissioning Specialists', desc: 'Trained at Yinyu factory in China. Certified for boiler installation and DIFE inspection support.' },
  { name: 'After-Sales Team', role: 'Service Engineers — Bangladesh', desc: 'Local team for spare parts supply, breakdown support, and annual maintenance contracts.' },
]

const certifications = [
  { name: 'China Class A Boiler License', body: 'Chinese Quality Supervision Bureau', color: 'bg-red-50 border-red-200 text-red-700' },
  { name: 'ISO 9001:2015', body: 'Quality Management System', color: 'bg-blue-50 border-blue-200 text-blue-700' },
  { name: 'ASME Certified', body: 'American Society of Mechanical Engineers', color: 'bg-purple-50 border-purple-200 text-purple-700' },
  { name: 'Boiler Board Bangladesh', body: 'DIFE — Factory & Establishment Inspection', color: 'bg-green-50 border-green-200 text-green-700' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-brand-blue-dark text-white py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1600)', backgroundSize: 'cover' }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-brand-green text-sm font-semibold uppercase tracking-widest mb-3">Our Story</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-6">Bangladesh&apos;s Trusted Boiler Import Partner</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            We bridge the gap between world-class Chinese boiler manufacturing and Bangladesh&apos;s industrial growth — with local expertise, compliance support, and lifetime service.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-brand-green text-sm font-semibold uppercase tracking-widest mb-3">Who We Are</p>
            <h2 className="text-3xl font-extrabold text-brand-blue mb-6">
              Bangladesh&apos;s Exclusive Agent for Yinyu Boiler
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We are Bangladesh&apos;s trusted partner for industrial boiler import and supply. As the exclusive indentor and local agent
              for <strong>Yinyu Boiler Co., Ltd.</strong> — a Class A licensed manufacturer located in Taikang, Henan Province, China —
              we provide complete end-to-end solutions from factory procurement to Boiler Board registration and commissioning.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our relationship with Yinyu factory means you get <strong>direct factory pricing</strong> — no Chinese trading company
              markup, no third-party margin. We negotiate on your behalf, inspect at factory, manage shipping and customs,
              and deliver to your factory gate in Bangladesh.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              We specialize in steam boilers, hot water boilers, thermal oil heaters, and biomass systems for the
              <strong> RMG, textile, dyeing, food, pharmaceutical, and chemical</strong> sectors across Bangladesh.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                'Class A Chinese Manufacturing',
                'Direct Factory Pricing',
                'Bangladesh Import & Logistics',
                'DIFE Boiler Board Support',
                'Installation & Commissioning',
                'Spare Parts & AMC',
              ].map(f => (
                <div key={f} className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle size={15} className="text-brand-green shrink-0" />
                  {f}
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-brand-blue text-white rounded-xl p-6 text-center">
                <p className="text-4xl font-extrabold">200+</p>
                <p className="text-blue-200 text-sm mt-1">Boilers Installed</p>
              </div>
              <div className="bg-brand-green text-white rounded-xl p-6 text-center">
                <p className="text-4xl font-extrabold">6+</p>
                <p className="text-green-100 text-sm mt-1">Years Experience</p>
              </div>
              <div className="bg-orange-500 text-white rounded-xl p-6 text-center">
                <p className="text-4xl font-extrabold">8</p>
                <p className="text-orange-100 text-sm mt-1">Districts Covered</p>
              </div>
              <div className="bg-gray-800 text-white rounded-xl p-6 text-center">
                <p className="text-4xl font-extrabold">100%</p>
                <p className="text-gray-300 text-sm mt-1">DIFE Compliant</p>
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1565793979706-e83e8c77edd6?w=600"
              alt="Yinyu Boiler Factory"
              className="rounded-xl w-full h-48 object-cover shadow-lg"
            />
            <div className="bg-brand-light rounded-xl p-4 border border-gray-200 text-sm text-gray-600">
              <p className="font-bold text-brand-blue mb-1">Yinyu Boiler Co., Ltd. — Our Manufacturing Partner</p>
              <p>Located in Taikang Industrial Zone, Henan Province, China. Class A Boiler Manufacturing License. 20+ years of industrial boiler production. Annual output: 2,000+ units.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16 px-4 bg-brand-light">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-extrabold text-brand-blue text-center mb-10">Our End-to-End Service Model</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { step: '01', title: 'Requirement Analysis', desc: 'We assess your factory\'s steam/heat demand, fuel type and budget.' },
              { step: '02', title: 'Factory Quotation', desc: 'Direct quote from Yinyu factory — no middleman pricing.' },
              { step: '03', title: 'Order & Production', desc: 'Order placed, production monitored, factory inspection arranged.' },
              { step: '04', title: 'Shipping & Customs', desc: 'Freight, Bangladesh customs clearance, and port handling managed.' },
              { step: '05', title: 'Installation', desc: 'Foundation, erection, piping and electrical commissioning at your site.' },
              { step: '06', title: 'DIFE Registration', desc: 'Boiler Board inspection support, documentation and certification filing.' },
            ].map(s => (
              <div key={s.step} className="bg-white rounded-xl p-5 border border-gray-100 text-center">
                <div className="w-10 h-10 bg-brand-blue text-white rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-3">{s.step}</div>
                <h4 className="font-bold text-brand-blue text-sm mb-2">{s.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-extrabold text-brand-blue text-center mb-10">Certifications & Compliance</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map(c => (
              <div key={c.name} className={`border rounded-xl p-5 flex items-start gap-4 ${c.color}`}>
                <Shield className="w-8 h-8 shrink-0" />
                <div>
                  <h4 className="font-bold">{c.name}</h4>
                  <p className="text-sm opacity-75">{c.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-16 px-4 bg-brand-blue text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-extrabold text-center mb-12">Our Journey</h2>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-700 hidden md:block" />
            <div className="space-y-6">
              {milestones.map((m, i) => (
                <div key={m.year} className={`flex gap-6 items-start ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} md:text-${i % 2 === 0 ? 'left' : 'right'}`}>
                  <div className="flex-1 md:text-right">
                    {i % 2 === 0 ? (
                      <div className="bg-white/10 rounded-xl p-4">
                        <p className="text-brand-green font-bold">{m.year}</p>
                        <p className="text-blue-100 text-sm">{m.event}</p>
                      </div>
                    ) : <div className="hidden md:block" />}
                  </div>
                  <div className="w-4 h-4 rounded-full bg-brand-green shrink-0 mt-4 md:mt-4 z-10" />
                  <div className="flex-1">
                    {i % 2 === 1 ? (
                      <div className="bg-white/10 rounded-xl p-4">
                        <p className="text-brand-green font-bold">{m.year}</p>
                        <p className="text-blue-100 text-sm">{m.event}</p>
                      </div>
                    ) : <div className="hidden md:block" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4 bg-brand-light">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-extrabold text-brand-blue text-center mb-10">Our Team</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {team.map(t => (
              <div key={t.name} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm text-center">
                <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-brand-blue">{t.name}</h3>
                <p className="text-brand-green text-xs font-semibold mb-3">{t.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-brand-green text-white text-center">
        <h2 className="text-2xl font-bold mb-3">Ready to Work Together?</h2>
        <p className="text-green-100 mb-6">Get a direct factory quote for your next boiler project in Bangladesh.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="bg-white text-brand-green px-8 py-3 rounded-lg font-bold hover:bg-green-50 transition-colors">
            Contact Us
          </Link>
          <Link href="/specifications" className="bg-green-800 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-900 transition-colors flex items-center gap-2">
            View Specifications <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
