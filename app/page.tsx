import Link from 'next/link'
import Image from 'next/image'
import {
  Factory, Shield, Wrench, HeadphonesIcon, Flame, Droplets, ThermometerSun,
  Leaf, Zap, Package, Shirt, Beaker, Apple, FileText, FlaskConical,
  CheckCircle, Star, ArrowRight, Phone, Quote
} from 'lucide-react'

const trustItems = [
  {
    icon: <Factory className="w-8 h-8" />,
    title: 'Factory Direct Pricing',
    desc: 'Skip the middlemen. Source direct from Taikang, Henan manufacturers at OEM prices.',
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Boiler Board Support',
    desc: 'Full DIFE Boiler Board registration, documentation and inspection support across Bangladesh.',
  },
  {
    icon: <Wrench className="w-8 h-8" />,
    title: 'Installation & Commissioning',
    desc: 'End-to-end project delivery — foundation, piping, erection, startup, and operator training.',
  },
  {
    icon: <HeadphonesIcon className="w-8 h-8" />,
    title: 'After-Sales Service',
    desc: 'AMC contracts, spare parts supply, emergency breakdown support — local team in Bangladesh.',
  },
]

const products = [
  {
    icon: <Flame className="w-10 h-10 text-orange-500" />,
    title: 'Steam Boilers',
    sub: 'Gas / Oil / Biogas',
    desc: 'WNS fire-tube series. 500 kg/hr – 20 TPH. 7–16 bar. Ideal for RMG, textile, food sectors.',
    tag: 'Most Popular',
  },
  {
    icon: <Droplets className="w-10 h-10 text-blue-500" />,
    title: 'Hot Water Boilers',
    sub: 'CWNS / SZS Series',
    desc: 'Industrial hot water supply for hotels, hospitals, laundries and district heating.',
    tag: null,
  },
  {
    icon: <ThermometerSun className="w-10 h-10 text-red-500" />,
    title: 'Thermal Oil Heaters',
    sub: 'YY(Q)W Series',
    desc: 'High-temperature process heating up to 300°C without pressure. Safe & efficient.',
    tag: null,
  },
  {
    icon: <Leaf className="w-10 h-10 text-green-600" />,
    title: 'Biomass Boilers',
    sub: 'Rice Husk / Wood Pellet',
    desc: 'DZL chain grate series. Burns rice husk, wood pellet, sawdust. Perfect for Bangladesh.',
    tag: 'BD Favorite',
  },
  {
    icon: <Zap className="w-10 h-10 text-yellow-500" />,
    title: 'Electric Boilers',
    sub: 'CLDR / CLDW Series',
    desc: 'Clean, emission-free steam generation. Ideal for pharma and food grade environments.',
    tag: null,
  },
  {
    icon: <Package className="w-10 h-10 text-purple-500" />,
    title: 'Pressure Vessels & Aux.',
    sub: 'Deaerators, Tanks, Economizers',
    desc: 'Complete boiler room solutions — softener, feed water tank, economizer, blowdown vessel.',
    tag: null,
  },
]

const applications = [
  { icon: <Shirt className="w-7 h-7" />, label: 'Textile & RMG', color: 'bg-blue-50 text-blue-700' },
  { icon: <Droplets className="w-7 h-7" />, label: 'Dyeing & Finishing', color: 'bg-indigo-50 text-indigo-700' },
  { icon: <Apple className="w-7 h-7" />, label: 'Food Processing', color: 'bg-green-50 text-green-700' },
  { icon: <Beaker className="w-7 h-7" />, label: 'Pharmaceuticals', color: 'bg-purple-50 text-purple-700' },
  { icon: <FileText className="w-7 h-7" />, label: 'Paper & Packaging', color: 'bg-yellow-50 text-yellow-700' },
  { icon: <FlaskConical className="w-7 h-7" />, label: 'Chemical Plants', color: 'bg-red-50 text-red-700' },
]

const whyUs = [
  {
    number: '01',
    title: 'Lower Cost, Same Class A Quality',
    desc: '15–30% better pricing than Taiguo/Taikang competitors. Direct Henan factory sourcing, no extra margins.',
  },
  {
    number: '02',
    title: 'Bangladesh Compliance Ready',
    desc: 'We handle Boiler Board (DIFE) registration, IBR documentation, and safety inspections so you don\'t have to.',
  },
  {
    number: '03',
    title: 'Fuel Flexibility for Bangladesh',
    desc: 'Gas, diesel, dual-fuel, and biomass (rice husk, wood pellet) — matched to Bangladesh\'s gas shortage reality.',
  },
  {
    number: '04',
    title: 'Local Support, Always',
    desc: 'Bangladesh-based installation team, spare parts warehouse, and Annual Maintenance Contracts (AMC).',
  },
]

const testimonials = [
  {
    quote: 'We purchased a 2 TPH biomass boiler through them. Installation was smooth, and the Boiler Board registration was handled entirely by their team. Highly recommend.',
    name: 'Md. Rafiqul Islam',
    role: 'Factory Manager, Textile Mill, Gazipur',
  },
  {
    quote: 'Best price we found for a 1 TPH gas boiler — 22% cheaper than local sourcing. Quality matches our old German unit. The commissioning engineer knew his work.',
    name: 'Engr. Kamrul Hasan',
    role: 'Maintenance Head, Dyeing Unit, Narayanganj',
  },
]

const caseStudies = [
  { cap: '500 kg/hr', fuel: 'Gas', client: 'Gazipur Dyeing Unit', year: '2024' },
  { cap: '2 TPH', fuel: 'Biomass (Rice Husk)', client: 'Narsingdi Textile Mill', year: '2024' },
  { cap: '1 TPH', fuel: 'Diesel', client: 'Chittagong Food Factory', year: '2023' },
]

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 hero-gradient" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1600)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        {/* BD flag stripe */}
        <div className="absolute top-0 left-0 w-2 h-full bg-brand-green" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-24 grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <div className="inline-flex items-center gap-2 bg-brand-green/20 border border-brand-green/40 rounded-full px-4 py-1.5 text-green-300 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Bangladesh Exclusive Agent — Yinyu Boiler, China
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Industrial Steam &<br />
              <span className="text-brand-green">Hot Water Boilers</span><br />
              <span className="text-3xl sm:text-4xl font-bold text-blue-200">Direct from China to Your Factory</span>
            </h1>
            <p className="mt-6 text-lg text-blue-200 leading-relaxed max-w-xl">
              Class A Chinese manufacturing. Bangladesh local support.<br />
              <span className="text-green-300 font-semibold">Boiler Board compliant.</span> Fuel-flexible. Factory-direct pricing.
            </p>

            {/* Stats */}
            <div className="flex gap-8 mt-8 mb-8">
              {[['500+', 'Units Installed'], ['Class A', 'Certified Mfr.'], ['15–30%', 'Cost Saving']].map(([v, l]) => (
                <div key={l}>
                  <p className="text-2xl font-extrabold text-white">{v}</p>
                  <p className="text-xs text-blue-300 mt-1">{l}</p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="bg-brand-orange hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg">
                Get Factory-Direct Quote
              </Link>
              <a href="https://wa.me/8801941646278" className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors flex items-center gap-2">
                WhatsApp Us
              </a>
            </div>

            {/* Certifications */}
            <div className="flex flex-wrap gap-3 mt-8">
              {['Boiler Board BD', 'ISO 9001', 'ASME', 'Class A License'].map(c => (
                <span key={c} className="bg-white/10 border border-white/20 text-blue-100 px-3 py-1 rounded-full text-xs font-medium">
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Right card */}
          <div className="hidden lg:block">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-6">Quick Enquiry</h3>
              <form className="space-y-4" action="/contact">
                <input type="text" placeholder="Your Name" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:border-green-400" />
                <input type="text" placeholder="Factory / Company Name" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:border-green-400" />
                <select className="w-full bg-brand-blue border border-white/20 rounded-lg px-4 py-3 text-blue-100 focus:outline-none focus:border-green-400">
                  <option value="">Boiler Type Required</option>
                  <option>Steam Boiler (Gas/Oil)</option>
                  <option>Biomass Boiler</option>
                  <option>Hot Water Boiler</option>
                  <option>Thermal Oil Heater</option>
                  <option>Electric Boiler</option>
                </select>
                <input type="text" placeholder="Required Capacity (kg/hr or TPH)" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:border-green-400" />
                <input type="tel" placeholder="Phone / WhatsApp" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:border-green-400" />
                <button type="submit" className="w-full bg-brand-orange hover:bg-orange-600 text-white py-3 rounded-lg font-bold transition-colors">
                  Send Enquiry →
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <section className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map(item => (
            <div key={item.title} className="flex gap-4 items-start p-4 rounded-xl hover:bg-brand-light transition-colors">
              <div className="text-brand-green shrink-0">{item.icon}</div>
              <div>
                <h3 className="font-bold text-brand-blue text-sm">{item.title}</h3>
                <p className="text-gray-500 text-xs mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="bg-brand-light py-20 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-brand-green text-sm font-semibold uppercase tracking-widest mb-2">About Us</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue section-title mb-6">
              Bangladesh&apos;s Trusted Boiler Import Partner
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We are Bangladesh&apos;s trusted partner for industrial boiler import and supply. As the exclusive local agent for
              <strong> Yinyu Boiler Co., Ltd.</strong> — a Class A licensed manufacturer in Taikang, Henan Province, China —
              we provide end-to-end solutions from procurement to <strong>Boiler Board registration and commissioning</strong>.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              We specialize in steam boilers, hot water boilers, thermal oil heaters, and biomass systems for the
              <strong> RMG, textile, food, pharmaceutical, and chemical</strong> sectors across Bangladesh.
              Our team handles import logistics, customs clearance, erection, and ongoing maintenance.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                'Class A Certified Manufacturing',
                'Full DIFE/Boiler Board Support',
                'Bangladesh Import & Customs',
                'End-to-end Project Delivery',
                'Spare Parts Availability',
                'AMC — Annual Maintenance',
              ].map(f => (
                <div key={f} className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle size={16} className="text-brand-green shrink-0" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
            <Link href="/about" className="inline-flex items-center gap-2 bg-brand-blue text-white px-6 py-3 rounded-lg font-semibold hover:bg-brand-blue-light transition-colors">
              Read Our Full Story <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden shadow-lg col-span-2">
              <img
                src="https://images.unsplash.com/photo-1565793979706-e83e8c77edd6?w=800"
                alt="Industrial boiler facility"
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400"
                alt="Factory floor"
                className="w-full h-36 object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400"
                alt="Engineering work"
                className="w-full h-36 object-cover"
              />
            </div>
            {/* Certification card */}
            <div className="col-span-2 bg-brand-blue text-white rounded-xl p-4 flex items-center gap-4">
              <Shield className="w-10 h-10 text-green-400 shrink-0" />
              <div>
                <p className="font-bold">Manufacturer: Yinyu Boiler Co., Ltd.</p>
                <p className="text-sm text-blue-200">Taikang, Henan Province, China — Class A Boiler License</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-brand-green text-sm font-semibold uppercase tracking-widest mb-2">Product Range</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue section-title inline-block">
              Industrial Boiler Solutions
            </h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Full range of industrial boilers sourced directly from Class A certified Chinese manufacturers — optimized for Bangladesh fuel and operating conditions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(p => (
              <Link href="/products" key={p.title} className="group card-hover bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:border-brand-green relative">
                {p.tag && (
                  <span className="absolute top-4 right-4 bg-brand-green text-white text-xs px-2 py-1 rounded-full font-semibold">
                    {p.tag}
                  </span>
                )}
                <div className="mb-4">{p.icon}</div>
                <h3 className="text-lg font-bold text-brand-blue">{p.title}</h3>
                <p className="text-brand-green text-sm font-medium mb-2">{p.sub}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                <div className="mt-4 flex items-center text-brand-green text-sm font-medium group-hover:gap-2 transition-all gap-1">
                  View Details <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/products" className="inline-flex items-center gap-2 border-2 border-brand-blue text-brand-blue px-8 py-3 rounded-lg font-bold hover:bg-brand-blue hover:text-white transition-colors">
              View All Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FACTORY SHOWCASE ── */}
      <section className="py-20 px-4 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-brand-green text-sm font-semibold uppercase tracking-widest mb-2">Factory Showcase</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold section-title inline-block">
              Craftsmanship — Direct from Taikang, Henan to Bangladesh
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { url: 'https://images.unsplash.com/photo-1565793979706-e83e8c77edd6?w=600', cap: 'Chinese Manufacturing Facility' },
              { url: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600', cap: 'Bangladesh Installation Site' },
              { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600', cap: 'Welding & Fabrication Process' },
              { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600', cap: 'Boiler Board Inspection' },
            ].map((img, i) => (
              <div key={i} className="rounded-xl overflow-hidden group relative">
                <img src={img.url} alt={img.cap} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-3">
                  <p className="text-xs text-white font-medium">{img.cap}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPLICATIONS ── */}
      <section className="py-20 px-4 bg-brand-light">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-brand-green text-sm font-semibold uppercase tracking-widest mb-2">Industries We Serve</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue section-title inline-block">
              Application Areas
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {applications.map(app => (
              <Link href="/applications" key={app.label} className={`card-hover ${app.color} rounded-2xl p-6 flex flex-col items-center text-center gap-3 border border-current/10`}>
                {app.icon}
                <span className="text-sm font-semibold leading-tight">{app.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-brand-green text-sm font-semibold uppercase tracking-widest mb-2">Why Choose Us</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue section-title inline-block">
              The Smart Choice for Bangladesh
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {whyUs.map(item => (
              <div key={item.number} className="flex gap-5 p-6 bg-brand-light rounded-2xl border border-gray-100">
                <div className="text-4xl font-extrabold text-brand-green/30 shrink-0 leading-none">{item.number}</div>
                <div>
                  <h3 className="text-lg font-bold text-brand-blue mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CASE STUDIES ── */}
      <section className="py-16 px-4 bg-brand-blue text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">Recent Bangladesh Installations</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((cs, i) => (
              <div key={i} className="bg-white/10 border border-white/20 rounded-xl p-5">
                <div className="text-3xl font-extrabold text-brand-green">{cs.cap}</div>
                <div className="text-sm text-blue-200 mb-1">Steam Boiler — {cs.fuel}</div>
                <div className="font-semibold">{cs.client}</div>
                <div className="text-xs text-blue-300 mt-1">Installed {cs.year} ✓</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 px-4 bg-brand-light">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-brand-green text-sm font-semibold uppercase tracking-widest mb-2">Client Testimonials</p>
            <h2 className="text-3xl font-extrabold text-brand-blue">What Our Clients Say</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 relative">
                <Quote className="w-8 h-8 text-brand-green/20 absolute top-4 right-4" />
                <div className="flex mb-4 gap-1">
                  {[...Array(5)].map((_, j) => <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-gray-600 leading-relaxed italic mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <p className="font-bold text-brand-blue">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUICK SPECS ── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
            <h2 className="text-2xl font-extrabold text-brand-blue">Popular Models — At a Glance</h2>
            <Link href="/specifications" className="text-brand-green font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
              Full Specification Table <ArrowRight size={14} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-brand-blue text-white">
                  {['Model', 'Capacity', 'Pressure', 'Fuel', 'Efficiency', 'Est. Price (USD)'].map(h => (
                    <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['WNS0.5', '500 kg/hr', '7–13 bar', 'Gas / Diesel', '95%', 'Contact Us'],
                  ['WNS1', '1,000 kg/hr', '7–13 bar', 'Gas / Diesel', '95%', 'Contact Us'],
                  ['DZL2', '2 TPH', '10–16 bar', 'Biomass', '85%', 'Contact Us'],
                  ['YY(Q)W', '600,000 kcal', '7 bar', 'Thermal Oil', '92%', 'Contact Us'],
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    {row.map((cell, j) => (
                      <td key={j} className={`px-4 py-3 border-b border-gray-100 ${j === 0 ? 'font-bold text-brand-blue' : 'text-gray-600'} ${j === 5 ? 'text-brand-orange font-semibold' : ''}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">Prices in USD FOB + Bangladesh customs & local delivery. Contact us for exact quote.</p>
        </div>
      </section>

      {/* ── CONTACT BAND ── */}
      <section className="py-16 px-4 bg-brand-green text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold mb-3">Get Your Factory-Direct Quote Today</h2>
          <p className="text-green-100 mb-8">Speak directly with our Bangladesh team — or scan WeChat for factory engineers in China.</p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a href="tel:+8801941646278" className="flex items-center gap-2 bg-white text-brand-green px-6 py-3 rounded-lg font-bold hover:bg-green-50 transition-colors">
              <Phone size={18} /> +880 1941-646278
            </a>
            <a href="https://wa.me/8801941646278" className="flex items-center gap-2 bg-green-800 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-900 transition-colors">
              WhatsApp Now
            </a>
            <Link href="/contact" className="bg-brand-orange text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors">
              Request Full Quote
            </Link>
          </div>
          <p className="text-green-200 text-sm">Bangladesh Office Hours: Saturday – Thursday, 9:00 AM – 6:00 PM (BST)</p>
        </div>
      </section>
    </>
  )
}
