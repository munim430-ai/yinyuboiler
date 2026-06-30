import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Industrial Boiler Applications Bangladesh | RMG, Textile, Food, Pharma | Yinyu BD',
  description: 'Industrial boiler solutions for Bangladesh RMG, textile dyeing, food processing, pharmaceuticals, paper mills and chemical plants.',
}

const industries = [
  {
    id: 'rmg-textile',
    title: 'Textile & RMG',
    bangla: 'গার্মেন্টস ও টেক্সটাইল',
    color: 'border-blue-500',
    headerBg: 'bg-blue-600',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
    overview: 'Bangladesh\'s RMG and textile sector is the backbone of the economy — and steam is the backbone of textile production. From garment washing and ironing to fabric treatment, steam is indispensable.',
    steamUses: ['Steam pressing & ironing', 'Garment washing machines', 'Boiler-powered autoclave', 'Sanforizing machines', 'Heat-setting processes'],
    recommended: [
      { model: 'WNS0.5 – WNS2', reason: 'Small to mid garment factories, gas or diesel' },
      { model: 'DZL2 – DZL4', reason: 'Larger mills with rice husk or wood pellet availability' },
    ],
    stats: [{ v: '4,000+', l: 'RMG factories in BD' }, { v: '500–2,000 kg/hr', l: 'Typical steam demand' }, { v: '7–10 bar', l: 'Working pressure' }],
  },
  {
    id: 'dyeing',
    title: 'Dyeing & Finishing',
    bangla: 'ডাইং ও ফিনিশিং',
    color: 'border-indigo-500',
    headerBg: 'bg-indigo-600',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600',
    overview: 'Dyeing and finishing factories in Narayanganj, Gazipur and Chittagong are the highest steam consumers in Bangladesh. Jet dyeing machines, stenter frames, and calenders require reliable, high-pressure steam.',
    steamUses: ['Jet dyeing machines (HTHP)', 'Stenter (heat-setting)', 'Calender & press machines', 'Bleaching & mercerizing', 'Hot water supply for washing'],
    recommended: [
      { model: 'WNS2 – WNS10', reason: 'Gas/diesel fired — 2 to 10 TPH for most dyeing units' },
      { model: 'SZL6 – SZL10', reason: 'Biomass option for gas-short factories' },
    ],
    stats: [{ v: '2–10 TPH', l: 'Typical demand' }, { v: '10–13 bar', l: 'Stenter pressure' }, { v: 'Gazipur / NJ', l: 'Main clusters' }],
  },
  {
    id: 'food',
    title: 'Food Processing',
    bangla: 'খাদ্য প্রক্রিয়াকরণ',
    color: 'border-green-500',
    headerBg: 'bg-green-600',
    image: 'https://images.unsplash.com/photo-1565793979706-e83e8c77edd6?w=600',
    overview: 'Food processing plants require clean steam for cooking, sterilization, and CIP (Clean-In-Place) operations. Boilers for food must meet hygiene and safety standards.',
    steamUses: ['Retort sterilization', 'Cooking & blanching', 'CIP (Clean-in-Place)', 'Evaporation & drying', 'Packaging & sealing heat'],
    recommended: [
      { model: 'WNS0.5 – WNS2', reason: 'Clean steam for food-grade applications' },
      { model: 'CLDR Electric', reason: 'For GMP-compliant food environments' },
    ],
    stats: [{ v: 'Clean Steam', l: 'Required for food contact' }, { v: '500–2,000 kg/hr', l: 'Common range' }, { v: 'ISO 9001', l: 'Quality requirement' }],
  },
  {
    id: 'pharma',
    title: 'Pharmaceuticals',
    bangla: 'ফার্মাসিউটিক্যালস',
    color: 'border-purple-500',
    headerBg: 'bg-purple-600',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
    overview: 'Pharmaceutical manufacturers in Bangladesh (Square, Beximco, Incepta etc.) require GMP-compliant pure steam for sterilization, HVAC, and process heating.',
    steamUses: ['Autoclave sterilization', 'Pure steam for GMP processes', 'HVAC & air conditioning systems', 'Water for injection (WFI) production', 'Clean room humidity control'],
    recommended: [
      { model: 'CLDR Electric', reason: 'Zero emissions, GMP compliant, pharmaceutical grade' },
      { model: 'WNS1 – WNS2', reason: 'Utility steam for non-sterile processes' },
    ],
    stats: [{ v: 'GMP Grade', l: 'Purity required' }, { v: 'Electric / Gas', l: 'Preferred fuels' }, { v: 'cGMP', l: 'Manufacturing standard' }],
  },
  {
    id: 'paper',
    title: 'Paper & Packaging',
    bangla: 'কাগজ ও প্যাকেজিং',
    color: 'border-yellow-500',
    headerBg: 'bg-yellow-600',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600',
    overview: 'Paper mills and packaging factories require large volumes of steam for drying, pressing, and corrugation processes. Biomass boilers are ideal for mills with sawdust or waste paper availability.',
    steamUses: ['Paper drying cylinders', 'Corrugated board pressing', 'Pulp cooking', 'Coating & calendering', 'Tissue paper production'],
    recommended: [
      { model: 'DZL4 – SZL10', reason: 'Biomass — use waste paper, sawdust, or wood chips' },
      { model: 'WNS4 – WNS10', reason: 'Gas/diesel for urban locations' },
    ],
    stats: [{ v: '4–20 TPH', l: 'Paper mill demand' }, { v: 'Biomass Ideal', l: 'Cost-effective fuel' }, { v: '10–16 bar', l: 'Typical pressure' }],
  },
  {
    id: 'chemical',
    title: 'Chemical Plants',
    bangla: 'রাসায়নিক কারখানা',
    color: 'border-red-500',
    headerBg: 'bg-red-600',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600',
    overview: 'Chemical plants and rubber manufacturers need high-temperature process heat — often above the limits of steam. Thermal oil heaters provide 300°C process heat at safe low pressure.',
    steamUses: ['Reactor jacket heating', 'Solvent distillation', 'Rubber vulcanization', 'Resin melting', 'Adhesive & paint production'],
    recommended: [
      { model: 'YY(Q)W Thermal Oil', reason: 'High temperature (300°C) at safe low pressure' },
      { model: 'WNS2 – WNS6', reason: 'Steam for utility and cleaning processes' },
    ],
    stats: [{ v: '200–300°C', l: 'Process temperature' }, { v: '0.3 MPa', l: 'Safe low pressure' }, { v: 'Thermal Oil', l: 'Preferred medium' }],
  },
]

export default function ApplicationsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-brand-blue-dark text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-brand-green text-sm font-semibold uppercase tracking-widest mb-3">Industries We Serve</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Application Areas</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Industry-specific boiler solutions for Bangladesh&apos;s fastest growing sectors.
            From RMG to pharmaceuticals — we have the right boiler for your process.
          </p>
        </div>
      </section>

      {/* Quick nav */}
      <div className="sticky top-16 z-40 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex gap-3 overflow-x-auto text-sm">
          {industries.map(ind => (
            <a key={ind.id} href={`#${ind.id}`} className="whitespace-nowrap px-4 py-1.5 rounded-full border border-gray-200 text-gray-600 hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-colors">
              {ind.title}
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 space-y-16">
        {industries.map((ind, i) => (
          <div key={ind.id} id={ind.id} className={`rounded-2xl border-l-4 ${ind.color} bg-white shadow-sm overflow-hidden`}>
            <div className={`${ind.headerBg} text-white px-8 py-5 flex items-center justify-between`}>
              <div>
                <h2 className="text-2xl font-extrabold">{ind.title}</h2>
                <p className="text-white/70 text-sm">{ind.bangla}</p>
              </div>
              <div className="flex gap-4">
                {ind.stats.map(s => (
                  <div key={s.l} className="text-center hidden md:block">
                    <p className="text-xl font-bold">{s.v}</p>
                    <p className="text-xs text-white/70">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-8">
                <p className="text-gray-600 leading-relaxed mb-5">{ind.overview}</p>
                <h4 className="font-bold text-brand-blue mb-3">Steam / Heat Applications</h4>
                <ul className="space-y-1.5 mb-6">
                  {ind.steamUses.map(u => (
                    <li key={u} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle size={14} className="text-brand-green shrink-0" /> {u}
                    </li>
                  ))}
                </ul>
                <h4 className="font-bold text-brand-blue mb-3">Recommended Boilers</h4>
                <div className="space-y-2">
                  {ind.recommended.map(r => (
                    <div key={r.model} className="bg-brand-light rounded-lg p-3 text-sm">
                      <span className="font-bold text-brand-blue">{r.model}</span>
                      <span className="text-gray-500 ml-2">— {r.reason}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex gap-3">
                  <Link href="/contact" className="bg-brand-orange text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-orange-600 transition-colors">
                    Get Quote
                  </Link>
                  <Link href="/specifications" className="border border-brand-blue text-brand-blue px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-brand-blue hover:text-white transition-colors">
                    View Specs
                  </Link>
                </div>
              </div>
              <img src={ind.image} alt={ind.title} className="w-full h-full object-cover min-h-48" />
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <section className="py-16 px-4 bg-brand-green text-white text-center">
        <h2 className="text-2xl font-bold mb-2">Don&apos;t See Your Industry?</h2>
        <p className="text-green-100 mb-6">We supply boilers to hospitals, hotels, laundries, ceramics, steel re-rolling mills and more.</p>
        <Link href="/contact" className="bg-white text-brand-green px-8 py-3 rounded-lg font-bold hover:bg-green-50 transition-colors inline-flex items-center gap-2">
          Discuss Your Application <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  )
}
