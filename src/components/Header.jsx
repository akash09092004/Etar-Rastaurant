import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { menuStructure, socialLinks } from '../data/siteData'

function DesktopMenuItem({ item }) {
  const [open, setOpen] = useState(false)
  const hasChildren = item.children?.length

  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {hasChildren ? (
        <button className="flex items-center gap-1 text-lg text-white/90 transition hover:text-[#d6a066]">
          <span>{item.label}</span>
          <ChevronDown size={18} className={`transition ${open ? 'rotate-180' : ''}`} />
        </button>
      ) : (
        <NavLink
          to={item.path}
          className={({ isActive }) =>
            `text-lg transition hover:text-[#d6a066] ${isActive ? 'text-[#d6a066]' : 'text-white/90'}`
          }
        >
          {item.label}
        </NavLink>
      )}

      {hasChildren && (
        <div
          className={`absolute left-0 top-full z-40 min-w-[290px] pt-6 transition ${open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'}`}
        >
          <div className="rounded-none border border-white/10 bg-[#0b1020] shadow-2xl shadow-black/40 backdrop-blur-md">
            {item.children.map((child) => (
              <DesktopSubItem key={child.label} item={child} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function DesktopSubItem({ item }) {
  const [open, setOpen] = useState(false)
  const hasChildren = item.children?.length

  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {hasChildren ? (
        <button className="flex w-full items-center justify-between gap-4 border-b border-white/10 px-6 py-4 text-left text-white transition hover:text-[#d6a066]">
          <span>{item.label}</span>
          <ChevronDown size={16} className="-rotate-90" />
        </button>
      ) : (
        <Link to={item.path} className="block border-b border-white/10 px-6 py-4 text-white transition hover:text-[#d6a066]">
          {item.label}
        </Link>
      )}

      {hasChildren && (
        <div className={`absolute left-full top-0 min-w-[320px] pl-3 transition ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
          <div className="border border-white/10 bg-[#0b1020] shadow-2xl shadow-black/50">
            {item.children.map((child) => (
              <Link key={child.label} to={child.path} className="block border-b border-white/10 px-6 py-4 text-white transition hover:text-[#d6a066]">
                {child.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function MobileMenuItem({ item, depth = 0, closeMenu }) {
  const [open, setOpen] = useState(false)
  const hasChildren = item.children?.length

  if (!hasChildren) {
    return (
      <NavLink
        to={item.path}
        onClick={closeMenu}
        className={({ isActive }) =>
          `block rounded-xl px-4 py-3 text-base ${depth > 0 ? 'ml-4 border-l border-white/10 pl-5' : ''} ${
            isActive ? 'bg-white/10 text-[#d6a066]' : 'text-white/90'
          }`
        }
      >
        {item.label}
      </NavLink>
    )
  }

  return (
    <div>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-white/90"
      >
        <span className={depth > 0 ? 'ml-4 border-l border-white/10 pl-5' : ''}>{item.label}</span>
        <ChevronDown size={18} className={`transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="space-y-1">
          {item.children.map((child) => (
            <MobileMenuItem key={child.label} item={child} depth={depth + 1} closeMenu={closeMenu} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="border-b border-white/10 bg-[#091018]/95 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 text-sm text-white/80">
            {socialLinks.map((social, index) => (
              <div key={social.label} className="flex items-center gap-4">
                <a href={social.href} className="transition hover:text-[#d6a066]">{social.short}</a>
                {index < socialLinks.length - 1 && <span className="text-white/20">|</span>}
              </div>
            ))}
          </div>
          <p className="hidden text-center text-sm text-white/80 lg:block">
            Welcome To Etar Restaurant. We Open Daily At 9:00 am And Close At 12:00 pm.
          </p>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img src="/assets/img/logo.webp" alt="Etar" className="h-14 w-auto object-contain" onError={(e) => { e.currentTarget.style.display='none' }} />
          <div>
            <div className="font-serif text-5xl font-semibold text-white">Etar</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-10 xl:flex">
          {menuStructure.map((item) => (
            <DesktopMenuItem key={item.label} item={item} />
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          {[Search, User, ShoppingBag].map((Icon, idx) => (
            <div key={idx} className="relative rounded-full border border-white/20 p-4 text-white transition hover:border-[#d6a066] hover:text-[#d6a066]">
              <Icon size={22} />
              {idx === 2 && <span className="absolute -right-1 -top-1 rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold text-white">02</span>}
            </div>
          ))}
        </div>

        <button className="rounded-xl border border-white/20 p-3 text-white xl:hidden" onClick={() => setMobileOpen(true)}>
          <Menu size={24} />
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] xl:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-full max-w-sm overflow-y-auto bg-[#08101b] p-5 shadow-2xl shadow-black/50">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-serif text-3xl text-white">Etar</span>
              <button className="rounded-lg border border-white/20 p-2 text-white" onClick={() => setMobileOpen(false)}>
                <X size={22} />
              </button>
            </div>
            <div className="space-y-2">
              {menuStructure.map((item) => (
                <MobileMenuItem key={item.label} item={item} closeMenu={() => setMobileOpen(false)} />
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
