
import { motion } from 'framer-motion'
import { ArrowRight, Star, Coffee } from 'lucide-react'

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F5EBDD] min-h-[85vh] flex items-center">

      {/* Decorative Background Circle */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#B77945]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 bg-white/70 rounded-full px-4 py-2 mb-7">
            <Star size={15} className="text-[#B77945] fill-[#B77945]" />
            <span className="text-xs tracking-widest uppercase text-[#70533D]">
              Crafted with love, served with warmth
            </span>
          </div>

          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.12] text-[#241710]">
            A little cup
            <br />
            of <span className="italic text-[#B77945]">happiness.</span>
          </h1>

          <p className="mt-7 max-w-md text-[#806B5B] leading-8 text-base md:text-lg">
            Discover the art of beautiful coffee. Freshly brewed,
            thoughtfully crafted, and made to make your everyday
            moments a little more special.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-9">
            <a
              href="/menu"
              className="group flex items-center gap-3 bg-[#241710] text-white px-7 py-4 rounded-full hover:bg-[#B77945] transition-all duration-300"
            >
              Explore Menu
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="/about"
              className="px-7 py-4 rounded-full border border-[#241710]/30 text-[#241710] hover:bg-white transition-all duration-300"
            >
              Our Story
            </a>
          </div>

          {/* Small Information */}
          <div className="flex items-center gap-4 mt-12">
            <div className="flex -space-x-3">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                alt="Coffee lover"
                className="w-10 h-10 rounded-full border-2 border-[#F5EBDD] object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100"
                alt="Coffee customer"
                className="w-10 h-10 rounded-full border-2 border-[#F5EBDD] object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100"
                alt="Coffee customer"
                className="w-10 h-10 rounded-full border-2 border-[#F5EBDD] object-cover"
              />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#241710]">
                Made for coffee lovers
              </p>
              <p className="text-xs text-[#8B6B55]">
                Every cup tells a story.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="relative rounded-t-[48%] rounded-b-[48%] overflow-hidden border-[10px] border-white/60 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1000"
              alt="Warm and beautiful coffee shop"
              className="w-full h-[480px] md:h-[580px] object-cover"
            />
          </div>

          {/* Floating Coffee Badge */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -left-5 top-20 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3"
          >
            <div className="bg-[#F5EBDD] p-3 rounded-full">
              <Coffee className="text-[#B77945]" size={24} />
            </div>
            <div>
              <p className="font-serif font-bold text-[#241710]">Freshly Brewed</p>
              <p className="text-xs text-[#8B6B55]">Made with passion</p>
            </div>
          </motion.div>

          {/* Floating Decorative Circle */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -bottom-6 -right-4 w-24 h-24 rounded-full border border-dashed border-[#B77945] flex items-center justify-center"
          >
            <span className="text-3xl">☕</span>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}

export default Hero
