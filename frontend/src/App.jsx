
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PopularProducts from './components/PopularProducts'
import OurStory from './components/OurStory'
import Testimonials from './components/Testimonials'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

import Menu from './pages/Menu'

function Home() {
  return (
    <>
      <Hero />
      <PopularProducts />
      <OurStory />
      <Testimonials />
      <Newsletter />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#F5EBDD]">
        <Toaster position="top-right" />

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
