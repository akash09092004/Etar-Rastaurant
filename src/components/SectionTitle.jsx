export default function SectionTitle({ eyebrow = 'Premium Taste', title, text, center = false }) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
      <span className="inline-block rounded-full border border-[#d6a066]/30 bg-[#d6a066]/10 px-4 py-1 text-sm tracking-[0.3em] text-[#d6a066] uppercase">
        {eyebrow}
      </span>
      <h2 className="mt-5 font-serif text-4xl leading-tight text-white sm:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-lg leading-8 text-white/70">{text}</p>}
    </div>
  )
}
