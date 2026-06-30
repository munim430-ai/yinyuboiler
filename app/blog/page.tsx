import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Clock, Tag } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Boiler Blog — Bangladesh Industry Insights | Yinyu Boiler BD',
  description: 'Expert articles on boiler selection, Boiler Board registration, fuel comparison, and industrial steam for Bangladesh RMG and textile industries.',
}

const articles = [
  {
    slug: 'boiler-board-registration-bangladesh',
    title: 'Bangladesh Boiler Board Registration Process — A Complete Guide for Factory Owners',
    excerpt: 'Step-by-step guide to getting your industrial boiler registered with DIFE (Department of Inspection for Factories and Establishments). Documents required, fees, inspection process, and timeline.',
    category: 'Compliance',
    readTime: '8 min read',
    date: 'June 2025',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600',
    tags: ['DIFE', 'Boiler Board', 'Registration', 'Compliance'],
    featured: true,
  },
  {
    slug: 'gas-vs-biomass-boiler-bangladesh',
    title: 'Gas vs. Biomass Boiler for RMG Factories in Bangladesh — Which is Better in 2025?',
    excerpt: 'Bangladesh faces chronic natural gas shortages. We compare natural gas, diesel, and biomass (rice husk, wood pellet) as boiler fuels — cost per kg of steam, availability, and regulatory outlook.',
    category: 'Technical Guide',
    readTime: '10 min read',
    date: 'May 2025',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
    tags: ['Fuel', 'Gas', 'Biomass', 'RMG', 'Cost Comparison'],
    featured: true,
  },
  {
    slug: 'chinese-boiler-vs-european-bangladesh',
    title: 'Chinese vs. European Boilers in Bangladesh — Is Class A Chinese Quality Good Enough?',
    excerpt: 'Many factory owners ask: are Chinese boilers reliable? We break down what Class A certification means, how it compares to ASME and European standards, and why Chinese units have dominated the Bangladesh market.',
    category: 'Buyer\'s Guide',
    readTime: '7 min read',
    date: 'April 2025',
    image: 'https://images.unsplash.com/photo-1565793979706-e83e8c77edd6?w=600',
    tags: ['Quality', 'Class A', 'China', 'ASME'],
    featured: false,
  },
  {
    slug: 'steam-boiler-sizing-guide',
    title: 'How to Size a Steam Boiler for Your Bangladesh Factory — Capacity Calculation Guide',
    excerpt: 'Undersized boiler = production downtime. Oversized boiler = wasted fuel. Learn how to correctly calculate your required steam output in kg/hr or TPH based on your machines and processes.',
    category: 'Technical Guide',
    readTime: '12 min read',
    date: 'March 2025',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600',
    tags: ['Steam Calculation', 'Sizing', 'kg/hr', 'TPH'],
    featured: false,
  },
  {
    slug: 'boiler-import-customs-bangladesh',
    title: 'Importing a Boiler to Bangladesh — Customs, HS Code, Duties & L/C Documentation',
    excerpt: 'Complete guide to importing an industrial boiler to Bangladesh. HS code, applicable customs duties, VAT, L/C documentation, pre-shipment inspection, and port clearance process explained.',
    category: 'Import Guide',
    readTime: '9 min read',
    date: 'February 2025',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600',
    tags: ['Import', 'Customs', 'HS Code', 'L/C', 'Bangladesh'],
    featured: false,
  },
  {
    slug: 'rice-husk-biomass-boiler-benefits',
    title: 'Rice Husk as Boiler Fuel in Bangladesh — Availability, Calorific Value & Best Boiler Types',
    excerpt: 'Bangladesh produces millions of tons of rice husk annually. This underutilized agricultural waste is a cost-effective boiler fuel. Learn calorific value, ash management, and which boilers work best.',
    category: 'Fuel Guide',
    readTime: '6 min read',
    date: 'January 2025',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
    tags: ['Rice Husk', 'Biomass', 'Fuel Cost', 'Agro'],
    featured: false,
  },
  {
    slug: 'boiler-amc-maintenance-bangladesh',
    title: 'Annual Maintenance Contract (AMC) for Industrial Boilers in Bangladesh — What Should It Include?',
    excerpt: 'A well-maintained boiler runs 30% more efficiently. We outline what a good AMC covers: scheduled inspections, tube cleaning, safety valve testing, water treatment, and emergency response SLAs.',
    category: 'Maintenance',
    readTime: '7 min read',
    date: 'December 2024',
    image: 'https://images.unsplash.com/photo-1565793979706-e83e8c77edd6?w=600',
    tags: ['AMC', 'Maintenance', 'Service', 'Boiler Care'],
    featured: false,
  },
]

const categoryColors: Record<string, string> = {
  'Compliance': 'bg-blue-100 text-blue-700',
  'Technical Guide': 'bg-purple-100 text-purple-700',
  "Buyer's Guide": 'bg-orange-100 text-orange-700',
  'Import Guide': 'bg-indigo-100 text-indigo-700',
  'Fuel Guide': 'bg-green-100 text-green-700',
  'Maintenance': 'bg-gray-100 text-gray-700',
}

export default function BlogPage() {
  const featured = articles.filter(a => a.featured)
  const rest = articles.filter(a => !a.featured)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-brand-blue-dark text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-brand-green text-sm font-semibold uppercase tracking-widest mb-3">Knowledge Base</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Boiler Industry Blog</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Expert guides on boiler selection, Boiler Board compliance, fuel comparison, and industrial steam solutions for Bangladesh factories.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Featured */}
        <h2 className="text-xl font-extrabold text-brand-blue mb-6">Featured Articles</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {featured.map(article => (
            <div key={article.slug} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden card-hover">
              <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${categoryColors[article.category] || 'bg-gray-100 text-gray-600'}`}>
                    {article.category}
                  </span>
                  <span className="text-xs text-gray-400 flex items-center gap-1"><Clock size={12} />{article.readTime}</span>
                  <span className="text-xs text-gray-400">{article.date}</span>
                </div>
                <h3 className="font-extrabold text-brand-blue text-lg leading-tight mb-3">{article.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{article.excerpt}</p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {article.tags.map(t => (
                    <span key={t} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{t}</span>
                  ))}
                </div>
                <Link href={`/blog/${article.slug}`} className="inline-flex items-center gap-1 text-brand-green font-semibold text-sm hover:gap-2 transition-all">
                  Read Article <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Rest */}
        <h2 className="text-xl font-extrabold text-brand-blue mb-6">More Articles</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map(article => (
            <div key={article.slug} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden card-hover">
              <img src={article.image} alt={article.title} className="w-full h-36 object-cover" />
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColors[article.category] || 'bg-gray-100 text-gray-600'}`}>
                    {article.category}
                  </span>
                  <span className="text-xs text-gray-400">{article.readTime}</span>
                </div>
                <h3 className="font-bold text-brand-blue text-sm leading-snug mb-2">{article.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-3 line-clamp-3">{article.excerpt}</p>
                <Link href={`/blog/${article.slug}`} className="inline-flex items-center gap-1 text-brand-green font-semibold text-xs hover:gap-2 transition-all">
                  Read more <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div className="mt-16 bg-brand-blue rounded-2xl p-10 text-white text-center">
          <h3 className="text-2xl font-extrabold mb-2">Stay Updated on Bangladesh Boiler Industry</h3>
          <p className="text-blue-200 mb-6">Get notified of new articles, price updates, and regulatory changes from DIFE.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:border-green-400"
            />
            <button className="bg-brand-orange hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-bold transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
