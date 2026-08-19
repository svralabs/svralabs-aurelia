import Hero from '../components/Hero.jsx'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

// Screen: aurelia_where_the_horizon_slows_down
// Hero-only page, different background image
export default function HorizonsPage() {
  return (
    <>
      <Hero variant="horizon" navbar={<Navbar />} />
      <Footer />
    </>
  )
}
