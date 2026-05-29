import SectionTitle from '../components/SectionTitle'

export default function GenericPage({ title, subtitle, image }) {
  return (
    <div className="pt-40">
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr,0.95fr] lg:px-8">
        <div>
          <SectionTitle title={title} text={subtitle} />
          <p className="mt-8 text-lg leading-8 text-white/70">
            This page is fully routed in React and styled using Tailwind CSS. You can now continue adding API data, forms, cards, sliders, or backend integration exactly like a real React project structure.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {['Premium UI blocks', 'Responsive layout', 'Reusable sections', 'Modern React routing'].map((item) => (
              <div key={item} className="rounded-[24px] border border-white/10 bg-white/5 px-5 py-4 text-white/80">{item}</div>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-[36px] border border-white/10 bg-white/5">
          <img src={image} alt={title} className="h-full w-full object-cover" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ['Beautiful Sections', 'Clean premium blocks and content cards designed to look attractive on all screens.'],
            ['Easy Customization', 'Change text, cards, buttons, hero sections, and forms with a clear file structure.'],
            ['Production Style', 'Organized routing and reusable components make it easy to scale the project.'],
          ].map(([heading, text]) => (
            <div key={heading} className="rounded-[28px] border border-white/10 bg-[#0b1220] p-6">
              <h3 className="text-2xl font-semibold text-white">{heading}</h3>
              <p className="mt-4 leading-7 text-white/70">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
