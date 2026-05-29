import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import { homeFeatures, stats } from '../data/siteData'

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top_right,_rgba(214,160,102,0.15),_transparent_28%),linear-gradient(90deg,_#08111b_0%,_#08111b_50%,_#101a26_50%,_#101a26_100%)] pt-44 sm:pt-48">
        <div className="absolute inset-y-0 left-0 hidden w-[28%] opacity-20 md:block" style={{ backgroundImage: 'url(/assets/img/bg-shape-1.webp)', backgroundSize: 'cover' }} />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pb-24">
          <div>
            <p className="mb-4 text-lg tracking-[0.2em] text-[#d6a066]">Fine Dining Experience</p>
            <h1 className="font-serif text-6xl leading-[0.92] text-white sm:text-7xl lg:text-8xl">
              Taste Great <span className="block text-transparent stroke-gold">Seafood</span>
              <span className="block">With Etar</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-white/70">
              Step into a premium dining world where elegant ambience, curated menus, and exceptional hospitality come together.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/pages/book-a-table" className="rounded-full bg-[#d6a066] px-8 py-4 font-semibold text-[#091018] transition hover:translate-y-[-2px]">
                Book A Table
              </Link>
              <Link to="/about" className="rounded-full border border-white/15 px-8 py-4 font-semibold text-white transition hover:border-[#d6a066] hover:text-[#d6a066]">
                Explore About
              </Link>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute inset-0 rounded-full bg-[#d6a066]/10 blur-3xl" />
            <img src="/assets/img/hero/hero-img-6.webp" alt="Seafood" className="relative z-10 w-full max-w-3xl object-contain drop-shadow-[0_25px_80px_rgba(0,0,0,0.7)]" />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {stats.map((item) => (
          <div key={item.label} className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <div className="font-serif text-5xl text-[#d6a066]">{item.value}</div>
            <p className="mt-3 text-white/70">{item.label}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative">
          <img src="/assets/img/about/about-img-1.webp" alt="About Etar" className="w-full rounded-[32px] object-cover" />
          <img src="/assets/img/about/about-img-4.webp" alt="Dish" className="absolute -bottom-8 right-6 hidden w-52 rounded-[28px] border-8 border-[#08111b] md:block" />
        </div>
        <div>
          <SectionTitle title="A luxury restaurant crafted for modern food lovers" text="Etar blends chef artistry, fresh ingredients, and sophisticated styling to create a remarkable dining journey for every guest." />
          <div className="mt-10 space-y-6">
            {homeFeatures.map((item) => (
              <div key={item.title} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
                <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 leading-7 text-white/70">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle center title="Chef specials and premium experiences" text="Discover handpicked offers, seasonal dishes, and curated moments designed for celebrations, dates, and memorable evenings." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            ['/assets/img/about/promo-1.webp', 'Seafood Collection'],
            ['/assets/img/about/promo-2.webp', 'Coffee & Dessert'],
            ['/assets/img/about/promo-3.webp', 'Private Dining'],
          ].map(([image, label]) => (
            <div key={label} className="group overflow-hidden rounded-[32px] border border-white/10 bg-white/5">
              <img src={image} alt={label} className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="p-6">
                <h3 className="text-2xl font-semibold">{label}</h3>
                <p className="mt-3 text-white/70">Designed with premium presentation, curated flavors, and graceful ambience.</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
