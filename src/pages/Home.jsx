import Hero from '../components/Hero.jsx'
import Navbar from '../components/Navbar.jsx'
import FeaturedRetreats from '../components/FeaturedRetreats.jsx'
import Philosophy from '../components/Philosophy.jsx'
import Footer from '../components/Footer.jsx'

// Screen: aurelia_journey_into_the_stillness
// Full landing page: Hero + Featured Retreats + Philosophy + Footer
export default function Home() {
  return (
    <>
      <Hero variant="journey" navbar={<Navbar />} />
      <FeaturedRetreats />
      <Philosophy />
      <Footer />
    </>
  )
}
