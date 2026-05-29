import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 text-center">
      <div>
        <h1 className="font-serif text-8xl text-[#d6a066]">404</h1>
        <p className="mt-4 text-xl text-white/70">Sorry, the page you are looking for does not exist.</p>
        <Link to="/" className="mt-8 inline-block rounded-full bg-[#d6a066] px-8 py-4 font-semibold text-[#08111b]">
          Back To Home
        </Link>
      </div>
    </div>
  )
}
