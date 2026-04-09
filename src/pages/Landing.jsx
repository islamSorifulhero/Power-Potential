import Navbar     from '../components/Navbar.jsx'
import Hero       from '../components/Hero.jsx'
import Training   from '../components/Training.jsx'
import Clients    from '../components/Clients.jsx'
import Footer, { Newsletter } from '../components/Footer.jsx'
import ProductsSection from '../components/ProductsSection.jsx'

export default function Landing() {
  return (
    <div className="bg-bg min-h-screen">
      <Navbar />
      <main>
        <Hero />
        {/* <Speciality /> */}
        <ProductsSection />
        <Training />
        <Clients />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
