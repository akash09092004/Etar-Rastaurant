import SectionTitle from '../components/SectionTitle'
import { aboutHighlights } from '../data/siteData'

export default function AboutPage() {
  return (
    <div className="pt-40">
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionTitle title="We create premium food stories through taste and design" text="Etar Restaurant is inspired by luxury hospitality and crafted dining. Every dish reflects passion, detail, and seasonal freshness." />
          <div className="mt-8 grid gap-4">
            {aboutHighlights.map((item) => (
              <div key={item} className="rounded-[24px] border border-white/10 bg-white/5 px-5 py-4 text-white/80">• {item}</div>
            ))}
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <img src="/assets/img/about/about-img-3.webp" alt="Restaurant" className="h-full w-full rounded-[28px] object-cover" />
          <img src="/assets/img/about/about-img-4.webp" alt="Interior" className="h-full w-full rounded-[28px] object-cover sm:mt-14" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-[36px] border border-white/10 bg-white/5 p-8 md:p-12">
          <SectionTitle title="Why guests choose Etar" text="From chef-crafted seafood to elegant coffee corners and curated events, we offer a complete premium dining destination." />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ['Elegant Ambience', 'Luxury-inspired interiors with balanced lighting and cozy seating for every mood.'],
              ['Signature Menus', 'Fresh seafood, premium beverages, and tasting experiences prepared with attention to detail.'],
              ['Guest-Centered Service', 'Warm hospitality, quick reservations, and personalized dining for every occasion.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[28px] border border-white/10 bg-[#0b1220] p-6">
                <h3 className="text-2xl font-semibold text-white">{title}</h3>
                <p className="mt-4 leading-7 text-white/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
