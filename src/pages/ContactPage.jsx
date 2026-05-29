import SectionTitle from '../components/SectionTitle'
import { contactCards } from '../data/siteData'

export default function ContactPage() {
  return (
    <div className="pt-40">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle center title="Contact us for reservations, events, and premium dining support" text="Share your booking needs, event requests, or dining questions. Our team is ready to help." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {contactCards.map((card) => (
            <div key={card.title} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-semibold text-[#d6a066]">{card.title}</h3>
              <p className="mt-3 text-white/70">{card.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-24 sm:px-6 lg:grid-cols-[1.1fr,0.9fr] lg:px-8">
        <div className="rounded-[36px] border border-white/10 bg-white/5 p-8 md:p-10">
          <h3 className="font-serif text-4xl text-white">Send A Message</h3>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <input className="rounded-2xl border border-white/10 bg-[#0b1220] px-5 py-4 text-white outline-none" placeholder="Your Name" />
            <input className="rounded-2xl border border-white/10 bg-[#0b1220] px-5 py-4 text-white outline-none" placeholder="Email Address" />
            <input className="rounded-2xl border border-white/10 bg-[#0b1220] px-5 py-4 text-white outline-none md:col-span-2" placeholder="Subject" />
            <textarea className="min-h-44 rounded-2xl border border-white/10 bg-[#0b1220] px-5 py-4 text-white outline-none md:col-span-2" placeholder="Write your message" />
            <button className="rounded-full bg-[#d6a066] px-8 py-4 font-semibold text-[#08111b] md:col-span-2 md:w-fit">Send Message</button>
          </div>
        </div>
        <div className="overflow-hidden rounded-[36px] border border-white/10 bg-white/5">
          <img src="/assets/img/about/contact-shape.webp" alt="Contact" className="h-full w-full object-cover" />
        </div>
      </section>
    </div>
  )
}
