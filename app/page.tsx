import Header from './components/Header'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import Services from './components/Services'
import Pricing from './components/Pricing'
import OurTools from './components/OurTools'
import WhyChooseUs from './components/WhyChooseUs'
import GettingStarted from './components/GettingStarted'
import ClientReviews from './components/ClientReviews'
import FAQ from './components/FAQ'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <TrustedBy />
      <Services />
      <Pricing />
      <OurTools />
      <WhyChooseUs />
      <GettingStarted />
      <ClientReviews />
      <FAQ />
      <ContactSection />
      <Footer />
    </>
  )
}
