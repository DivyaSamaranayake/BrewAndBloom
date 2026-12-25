
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PopularProducts from './components/PopularProducts'
import OurStory from './components/OurStory'
import Testimonials from './components/Testimonials'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#F5EBDD]">
      <Toaster position="top-right" />

      <Navbar />
      <Hero />
      <PopularProducts />
      <OurStory />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  )
}

export default App
