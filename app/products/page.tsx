import type { Metadata } from 'next'
import Link from 'next/link'
import { Flame, Droplets, ThermometerSun, Leaf, Zap, Package, ArrowRight, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Industrial Boiler Products | Steam, Biomass, Thermal Oil | Yinyu BD',
  description: 'Browse our full range of industrial boilers — gas steam boilers, biomass boilers, hot water boilers, thermal oil heaters. Direct from China to Bangladesh.',
}

const products = [
  {
    id: 'steam',
    icon: <Flame className="w-12 h-12 text-orange-500" />,
    title: 'Steam Boilers (Gas/Oil/Biogas)',
    series: 'WNS Series — Fire Tube',
    range: '500 kg/hr – 20 TPH',
    pressure: '7 – 16 bar',
    fuel: 'Natural Gas, Diesel, Dual-Fuel, Biogas',
    efficiency: 'Up to 96%',
    image: 'https://images.unsplash.com/photo-1565793979706-e83e8c77edd6?w=600',
    features: [
      'Three-pass wet-back fire-tube design',
      'Automatic burner with safety controls',
      'PLC control panel with remote monitoring',
      'Insulated steam drum with manholes',
      'ASME & China Class A certified',
      'Quick start — 15 minutes to full steam',
    ],
    applications: 'Textile dyeing, RMG garments, food processing, hospitals',
    tag: 'Most Popular',
    tagColor: 'bg-orange-500',
  },
  {
    id: 'hot-water',
    icon: <Droplets className="w-12 h-12 text-blue-500" />,
    title: 'Hot Water Boilers',
    series: 'CWNS / SZS Series',
    range: '0.35 MW – 14 MW',
    pressure: '0.4 – 1.6 MPa',
    fuel: 'Gas, Diesel, Dual-Fuel',
    efficiency: 'Up to 95%',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600',
    features: [
      'Horizontal three-pass structure',
      'Condensing heat recovery option',
      'Corrosion-resistant stainless steel flue',
      'Low NOx burner available',
      'Modular installation — fast commissioning',
      '65–115°C supply water temperature',
    ],
    applications: 'Hotels, laundries, district heating, chemical plants',
    tag: null,
    tagColor: '',
  },
  {
    id: 'thermal-oil',
    icon: <ThermometerSun className="w-12 h-12 text-red-500" />,
    title: 'Thermal Oil Heaters',
    series: 'YY(Q)W Series',
    range: '350,000 – 7,000,000 kcal/hr',
    pressure: '0.3 MPa (Low pressure)',
    fuel: 'Gas, Diesel, Coal',
    efficiency: 'Up to 92%',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600',
    features: [
      'High temperature (300°C) at low pressure',
      'Spiral coil structure for maximum heat transfer',
      'Safe — no high-pressure steam hazard',
      'Automatic temperature control',
      'Asphalt, resin, rubber industry grade',
      'Long service life — anti-corrosion design',
    ],
    applications: 'Asphalt plants, chemical reactors, rubber processing, pharma',
    tag: null,
    tagColor: '',
  },
  {
    id: 'biomass',
    icon: <Leaf className="w-12 h-12 text-green-600" />,
    title: 'Biomass Boilers',
    series: 'DZL / SZL Chain Grate Series',
    range: '1 TPH – 35 TPH',
    pressure: '10 – 25 bar',
    fuel: 'Rice Husk, Wood Pellet, Sawdust, Bagasse',
    efficiency: '80 – 88%',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
    features: [
      'Mechanical chain grate stoker',
      'Multiple fuel compatibility',
      'Automatic fuel feeding system',
      'Cyclone & bag filter dust removal',
      'Low emission — meets Bangladesh standards',
      'Economizer for heat recovery',
    ],
    applications: 'Textile mills, paper mills, brick kilns, agro-processing',
    tag: 'BD Favorite',
    tagColor: 'bg-green-600',
  },
  {
    id: 'electric',
    icon: <Zap className="w-12 h-12 text-yellow-500" />,
    title: 'Electric Boilers',
    series: 'CLDR / CLDW Series',
    range: '30 kW – 3,600 kW',
    pressure: '0.4 – 1.0 MPa',
    fuel: 'Electricity',
    efficiency: '98 – 99%',
    image: 'https://images.unsplash.com/photo-1565793979706-e83e8c77edd6?w=600',
    features: [
      'Zero local emissions — fully electric',
      'Instant heating — no warm-up time',
      'Compact design — minimal footprint',
      'Ideal for pharmaceutical GMP areas',
      'PLC smart control with data logging',
      'Safe in enclosed or sensitive environments',
    ],
    applications: 'Pharmaceuticals, food grade steam, labs, hospitals',
    tag: null,
    tagColor: '',
  },
  {
    id: 'pressure-vessels',
    icon: <Package className="w-12 h-12 text-purple-500" />,
    title: 'Pressure Vessels & Auxiliaries',
    series: 'Complete Boiler Room Solutions',
    range: 'Custom sizing',
    pressure: 'Per design specification',
    fuel: 'N/A',
    efficiency: 'N/A',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600',
    features: [
      'Deaerators (spray & tray type)',
      'Feed water tanks & pumps',
      'Blow-down vessels & flash tanks',
      'Steam headers & manifolds',
      'Water softeners & treatment systems',
      'Economizers & air pre-heaters',
    ],
    applications: 'Complete boiler room turnkey packages for any industry',
    tag: null,
    tagColor: '',
  },
]

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-brand-blue-dark text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-brand-green text-sm font-semibold uppercase tracking-widest mb-3">Product Range</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Industrial Boiler Solutions</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Class A certified Chinese manufacturing, sourced direct from Taikang, Henan.
            Every unit customized for Bangladesh fuel types and Boiler Board requirements.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 px-4 bg-brand-light">
        <div className="max-w-7xl mx-auto space-y-12">
          {products.map((p, i) => (
            <div key={p.id} className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden grid md:grid-cols-2 gap-0`}>
              <div className={`relative ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                <img src={p.image} alt={p.title} className="w-full h-64 md:h-full object-cover" />
                {p.tag && (
                  <span className={`absolute top-4 left-4 ${p.tagColor} text-white text-xs px-3 py-1 rounded-full font-semibold`}>
                    {p.tag}
                  </span>
                )}
              </div>
              <div className={`p-8 ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                <div className="mb-3">{p.icon}</div>
                <h2 className="text-2xl font-extrabold text-brand-blue mb-1">{p.title}</h2>
                <p className="text-brand-green font-semibold text-sm mb-4">{p.series}</p>

                <div className="grid grid-cols-2 gap-3 mb-5 text-sm">
                  {[
                    ['Capacity', p.range],
                    ['Pressure', p.pressure],
                    ['Fuel', p.fuel],
                    ['Efficiency', p.efficiency],
                  ].map(([label, val]) => (
                    <div key={label} className="bg-brand-light rounded-lg p-3">
                      <p className="text-xs text-gray-400 font-medium">{label}</p>
                      <p className="font-bold text-brand-blue text-sm mt-0.5">{val}</p>
                    </div>
                  ))}
                </div>

                <h4 className="font-semibold text-gray-700 mb-2 text-sm">Key Features</h4>
                <ul className="space-y-1 mb-5">
                  {p.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle size={14} className="text-brand-green mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <p className="text-xs text-gray-400 mb-4 italic">Applications: {p.applications}</p>

                <div className="flex gap-3">
                  <Link href="/contact" className="bg-brand-orange text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-orange-600 transition-colors">
                    Get Quote
                  </Link>
                  <Link href="/specifications" className="border border-brand-blue text-brand-blue px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-brand-blue hover:text-white transition-colors">
                    Specifications
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-brand-green text-white text-center">
        <h2 className="text-2xl font-bold mb-2">Need a Custom Specification?</h2>
        <p className="text-green-100 mb-6">Our engineers work directly with Yinyu factory to spec your exact requirements.</p>
        <Link href="/contact" className="bg-white text-brand-green px-8 py-3 rounded-lg font-bold hover:bg-green-50 transition-colors">
          Contact Our Engineers
        </Link>
      </section>
    </div>
  )
}
