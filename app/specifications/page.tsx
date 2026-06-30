import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, Info } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Boiler Specifications & Price Guide Bangladesh | Yinyu Boiler',
  description: 'Technical specifications for industrial boilers available in Bangladesh. WNS steam boilers, DZL biomass, thermal oil heaters. Capacity, pressure, fuel, efficiency comparison.',
}

const steamBoilers = [
  { model: 'WNS0.3', cap: '300 kg/hr', pressure: '7–13 bar', fuel: 'Gas / Diesel', eff: '95%', power: '0.21 MW', size: '2.8×1.4×2.0 m', weight: '~2.5 T' },
  { model: 'WNS0.5', cap: '500 kg/hr', pressure: '7–13 bar', fuel: 'Gas / Diesel', eff: '95%', power: '0.35 MW', size: '3.2×1.6×2.2 m', weight: '~3.5 T' },
  { model: 'WNS1', cap: '1,000 kg/hr', pressure: '7–13 bar', fuel: 'Gas / Diesel', eff: '95%', power: '0.7 MW', size: '3.8×1.9×2.6 m', weight: '~5.5 T' },
  { model: 'WNS2', cap: '2,000 kg/hr', pressure: '10–16 bar', fuel: 'Gas / Diesel', eff: '96%', power: '1.4 MW', size: '4.5×2.2×3.0 m', weight: '~9 T' },
  { model: 'WNS4', cap: '4,000 kg/hr', pressure: '10–16 bar', fuel: 'Gas / Diesel', eff: '96%', power: '2.8 MW', size: '5.5×2.5×3.3 m', weight: '~15 T' },
  { model: 'WNS6', cap: '6,000 kg/hr', pressure: '10–16 bar', fuel: 'Gas / Diesel', eff: '96%', power: '4.2 MW', size: '6.0×2.8×3.5 m', weight: '~21 T' },
  { model: 'WNS10', cap: '10,000 kg/hr', pressure: '10–25 bar', fuel: 'Gas / Diesel', eff: '96%', power: '7 MW', size: '7.5×3.2×4.0 m', weight: '~35 T' },
  { model: 'WNS20', cap: '20,000 kg/hr', pressure: '10–25 bar', fuel: 'Gas / Diesel', eff: '96%', power: '14 MW', size: '10×4.0×5.0 m', weight: '~65 T' },
]

const biomassBoilers = [
  { model: 'DZL1', cap: '1 TPH', pressure: '10–16 bar', fuel: 'Rice Husk / Wood', eff: '82%', grate: 'Single drum chain grate', ash: 'Mechanical' },
  { model: 'DZL2', cap: '2 TPH', pressure: '10–16 bar', fuel: 'Rice Husk / Wood', eff: '83%', grate: 'Single drum chain grate', ash: 'Mechanical' },
  { model: 'DZL4', cap: '4 TPH', pressure: '10–16 bar', fuel: 'Rice Husk / Wood', eff: '84%', grate: 'Double drum chain grate', ash: 'Mechanical + Cyclone' },
  { model: 'SZL6', cap: '6 TPH', pressure: '10–25 bar', fuel: 'Biomass / Sawdust', eff: '85%', grate: 'Double drum water tube', ash: 'Bag Filter' },
  { model: 'SZL10', cap: '10 TPH', pressure: '10–25 bar', fuel: 'Biomass / Coal', eff: '86%', grate: 'Double drum water tube', ash: 'Electrostatic' },
]

const thermalOil = [
  { model: 'YY(Q)W-350', cap: '350,000 kcal/hr', temp: '200–300°C', pressure: '0.3 MPa', fuel: 'Gas / Diesel', eff: '92%' },
  { model: 'YY(Q)W-600', cap: '600,000 kcal/hr', temp: '200–300°C', pressure: '0.3 MPa', fuel: 'Gas / Diesel', eff: '92%' },
  { model: 'YY(Q)W-1200', cap: '1,200,000 kcal/hr', temp: '200–300°C', pressure: '0.3 MPa', fuel: 'Gas / Diesel', eff: '92%' },
  { model: 'YY(Q)W-2400', cap: '2,400,000 kcal/hr', temp: '200–300°C', pressure: '0.3 MPa', fuel: 'Gas / Diesel', eff: '92%' },
]

const headers = {
  steam: ['Model', 'Capacity', 'Pressure', 'Fuel', 'Efficiency', 'Heat Output', 'Footprint (L×W×H)', 'Weight'],
  biomass: ['Model', 'Capacity', 'Pressure', 'Fuel', 'Efficiency', 'Grate Type', 'Dust Removal'],
  thermal: ['Model', 'Capacity (kcal/hr)', 'Max Temp', 'System Pressure', 'Fuel', 'Efficiency'],
}

export default function SpecificationsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-brand-blue-dark text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-brand-green text-sm font-semibold uppercase tracking-widest mb-3">Technical Reference</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Boiler Specifications</h1>
          <p className="text-blue-200 text-lg">
            Complete technical data for all models available in Bangladesh.
            Units: kg/hr, TPH, bar, kcal/hr — as used by Bangladesh engineers.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16 space-y-16">
        {/* Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3 text-sm text-blue-700">
          <Info size={18} className="shrink-0 mt-0.5" />
          <div>
            <strong>Pricing:</strong> Contact us for current USD pricing. Prices vary based on pressure rating, burner specification, auxiliary equipment, and delivery terms (CFR Chittagong).
            BDT conversion available at current exchange rate. All units comply with Bangladesh Boiler Board (DIFE) and ASME standards.
          </div>
        </div>

        {/* Steam Boilers */}
        <div>
          <h2 className="text-2xl font-extrabold text-brand-blue mb-2">WNS Series — Gas/Diesel Steam Boilers</h2>
          <p className="text-gray-500 text-sm mb-6">Three-pass wet-back fire-tube steam boilers. Most popular for Bangladesh RMG, textile and food sectors.</p>
          <div className="overflow-x-auto rounded-xl shadow-sm border border-gray-200">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-brand-blue text-white">
                  {headers.steam.map(h => <th key={h} className="px-4 py-3 text-left font-semibold whitespace-nowrap">{h}</th>)}
                  <th className="px-4 py-3 text-left font-semibold">Quote (USD)</th>
                </tr>
              </thead>
              <tbody>
                {steamBoilers.map((row, i) => (
                  <tr key={row.model} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-3 font-bold text-brand-blue border-b border-gray-100">{row.model}</td>
                    <td className="px-4 py-3 border-b border-gray-100 font-semibold">{row.cap}</td>
                    <td className="px-4 py-3 border-b border-gray-100">{row.pressure}</td>
                    <td className="px-4 py-3 border-b border-gray-100">{row.fuel}</td>
                    <td className="px-4 py-3 border-b border-gray-100 text-green-600 font-semibold">{row.eff}</td>
                    <td className="px-4 py-3 border-b border-gray-100">{row.power}</td>
                    <td className="px-4 py-3 border-b border-gray-100 text-xs text-gray-500">{row.size}</td>
                    <td className="px-4 py-3 border-b border-gray-100 text-xs">{row.weight}</td>
                    <td className="px-4 py-3 border-b border-gray-100">
                      <Link href="/contact" className="text-brand-orange hover:underline font-semibold text-xs whitespace-nowrap">Request →</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Biomass */}
        <div>
          <h2 className="text-2xl font-extrabold text-brand-blue mb-2">DZL / SZL Series — Biomass Boilers</h2>
          <p className="text-gray-500 text-sm mb-6">Chain grate stoker boilers. Burns rice husk, wood pellet, sawdust, bagasse. Bangladesh&apos;s preferred choice where gas is unavailable.</p>
          <div className="overflow-x-auto rounded-xl shadow-sm border border-gray-200">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-brand-green text-white">
                  {headers.biomass.map(h => <th key={h} className="px-4 py-3 text-left font-semibold whitespace-nowrap">{h}</th>)}
                  <th className="px-4 py-3 text-left font-semibold">Quote (USD)</th>
                </tr>
              </thead>
              <tbody>
                {biomassBoilers.map((row, i) => (
                  <tr key={row.model} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-3 font-bold text-brand-blue border-b border-gray-100">{row.model}</td>
                    <td className="px-4 py-3 border-b border-gray-100 font-semibold">{row.cap}</td>
                    <td className="px-4 py-3 border-b border-gray-100">{row.pressure}</td>
                    <td className="px-4 py-3 border-b border-gray-100">{row.fuel}</td>
                    <td className="px-4 py-3 border-b border-gray-100 text-green-600 font-semibold">{row.eff}</td>
                    <td className="px-4 py-3 border-b border-gray-100 text-xs">{row.grate}</td>
                    <td className="px-4 py-3 border-b border-gray-100 text-xs">{row.ash}</td>
                    <td className="px-4 py-3 border-b border-gray-100">
                      <Link href="/contact" className="text-brand-orange hover:underline font-semibold text-xs whitespace-nowrap">Request →</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Thermal Oil */}
        <div>
          <h2 className="text-2xl font-extrabold text-brand-blue mb-2">YY(Q)W Series — Thermal Oil Heaters</h2>
          <p className="text-gray-500 text-sm mb-6">High-temperature heating at low pressure. Ideal for chemical, rubber, asphalt, pharmaceutical processes.</p>
          <div className="overflow-x-auto rounded-xl shadow-sm border border-gray-200">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-700 text-white">
                  {headers.thermal.map(h => <th key={h} className="px-4 py-3 text-left font-semibold whitespace-nowrap">{h}</th>)}
                  <th className="px-4 py-3 text-left font-semibold">Quote (USD)</th>
                </tr>
              </thead>
              <tbody>
                {thermalOil.map((row, i) => (
                  <tr key={row.model} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-3 font-bold text-brand-blue border-b border-gray-100">{row.model}</td>
                    <td className="px-4 py-3 border-b border-gray-100 font-semibold">{row.cap}</td>
                    <td className="px-4 py-3 border-b border-gray-100 text-orange-600 font-semibold">{row.temp}</td>
                    <td className="px-4 py-3 border-b border-gray-100">{row.pressure}</td>
                    <td className="px-4 py-3 border-b border-gray-100">{row.fuel}</td>
                    <td className="px-4 py-3 border-b border-gray-100 text-green-600 font-semibold">{row.eff}</td>
                    <td className="px-4 py-3 border-b border-gray-100">
                      <Link href="/contact" className="text-brand-orange hover:underline font-semibold text-xs whitespace-nowrap">Request →</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Comparison CTA */}
        <div className="bg-brand-blue rounded-2xl p-8 text-white grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-xl font-bold mb-3">Need Help Choosing the Right Model?</h3>
            <ul className="space-y-2 text-blue-200 text-sm">
              {[
                'Tell us your required steam output (kg/hr or TPH)',
                'Tell us your preferred fuel (gas, diesel, biomass)',
                'Tell us your working pressure requirement (bar)',
                'We will recommend the exact model + price',
              ].map(p => (
                <li key={p} className="flex items-start gap-2">
                  <CheckCircle size={14} className="text-brand-green shrink-0 mt-0.5" /> {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <Link href="/contact" className="block bg-brand-orange hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-bold text-center transition-colors">
              Request Exact Quote
            </Link>
            <a href="https://wa.me/8801941646278" className="block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-bold text-center transition-colors">
              WhatsApp for Instant Answer
            </a>
            <p className="text-xs text-blue-300 text-center">Response within 2 hours during business hours (Sat–Thu, 9AM–6PM BST)</p>
          </div>
        </div>

        {/* Units reference */}
        <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
          <h3 className="font-bold text-brand-blue mb-4">Unit Reference for Bangladesh Engineers</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="font-semibold text-gray-700 mb-2">Capacity Conversions</p>
              <ul className="text-gray-500 space-y-1">
                <li>1 TPH = 1,000 kg/hr</li>
                <li>1 TPH ≈ 696 kW = 0.696 MW</li>
                <li>1 TPH ≈ 2,381,000 BTU/hr</li>
                <li>1 kg/cm² ≈ 0.98 bar ≈ 14.2 psi</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-gray-700 mb-2">Common Bangladesh Needs</p>
              <ul className="text-gray-500 space-y-1">
                <li>Small garment factory: 500–1,000 kg/hr</li>
                <li>Medium textile mill: 2–4 TPH</li>
                <li>Large dyeing unit: 6–10 TPH</li>
                <li>Food processing: 500 kg/hr – 2 TPH</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-gray-700 mb-2">Fuel Availability in BD</p>
              <ul className="text-gray-500 space-y-1">
                <li>Gas: Limited — mostly Dhaka & Ctg</li>
                <li>Diesel: Available nationwide</li>
                <li>Rice Husk: Abundant in agro zones</li>
                <li>Wood Pellet: Imported or local mills</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
