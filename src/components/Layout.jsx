import Header from './Header'
import Footer from './Footer'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[#08111b] text-white">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
