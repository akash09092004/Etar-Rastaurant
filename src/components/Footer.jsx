export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070d16]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 text-white sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <h3 className="font-serif text-3xl text-[#d6a066]">Etar</h3>
          <p className="mt-4 text-white/70">
            Premium restaurant experience with elegant ambience, fresh seafood, handcrafted coffee, and memorable dining.
          </p>
        </div>
        <div>
          <h4 className="text-xl font-semibold">Quick Links</h4>
          <ul className="mt-4 space-y-3 text-white/70">
            <li>Home</li>
            <li>About</li>
            <li>Pages</li>
            <li>Shop</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xl font-semibold">Opening Hours</h4>
          <ul className="mt-4 space-y-3 text-white/70">
            <li>Monday - Friday: 9:00 AM - 11:00 PM</li>
            <li>Saturday: 10:00 AM - 12:00 PM</li>
            <li>Sunday: Family Special Night</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xl font-semibold">Newsletter</h4>
          <p className="mt-4 text-white/70">Get latest offers, menus, and exclusive events.</p>
          <div className="mt-5 flex rounded-full border border-white/10 bg-white/5 p-2">
            <input placeholder="Enter your email" className="w-full bg-transparent px-4 text-white outline-none placeholder:text-white/40" />
            <button className="rounded-full bg-[#d6a066] px-5 py-2 font-semibold text-[#0b1220]">Join</button>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-white/60">
        © 2026 Etar Restaurant. All rights reserved.
      </div>
    </footer>
  )
}
