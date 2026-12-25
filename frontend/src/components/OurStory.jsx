
import { motion } from 'framer-motion'
import { ArrowRight, Coffee, Heart, Leaf } from 'lucide-react'

function OurStory() {
  return (
    <section className="bg-[#F5EBDD] py-24 px-6 lg:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-t-[48%] rounded-b-[48%] max-w-md mx-auto">
            <img
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900"
              alt="Barista preparing freshly brewed coffee"
              className="w-full h-[520px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Floating Badge */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute bottom-16 -right-2 md:right-0 bg-white p-5 rounded-2xl shadow-xl"
          >
            <Coffee size={28} className="text-[#B77945] mb-2" />
            <p className="font-serif text-xl font-bold text-[#241710]">
              Brewed with love
            </p>
            <p className="text-xs text-[#8B6B55] mt-1">
              Every single day.
            </p>
          </motion.div>
        </motion.div>

        {/* Story Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[#B77945] uppercase tracking-[0.3em] text-xs font-semibold mb-5">
            More than just coffee
          </p>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-[#241710]">
            A story brewed
            <br />
            with <span className="italic text-[#B77945]">passion.</span>
          </h2>

          <p className="text-[#806B5B] leading-8 mt-7">
            At Brew & Bloom, we believe the best moments in life are
            often the simplest ones. A warm cup of coffee, a familiar
            smile, and a little time to slow down.
          </p>

          <p className="text-[#806B5B] leading-8 mt-4">
            Our love for coffee inspires everything we do. From
            thoughtfully selected beans to carefully crafted drinks,
            every cup is made to bring a little happiness to your day.
          </p>

          {/* Brand Values */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-9">
            <div>
              <Coffee size={24} className="text-[#B77945] mb-3" />
              <h3 className="font-semibold text-[#241710]">Quality</h3>
              <p className="text-xs text-[#8B6B55] mt-1">Finest coffee moments</p>
            </div>

            <div>
              <Heart size={24} className="text-[#B77945] mb-3" />
              <h3 className="font-semibold text-[#241710]">Passion</h3>
              <p className="text-xs text-[#8B6B55] mt-1">Made with love</p>
            </div>

            <div>
              <Leaf size={24} className="text-[#B77945] mb-3" />
              <h3 className="font-semibold text-[#241710]">Freshness</h3>
              <p className="text-xs text-[#8B6B55] mt-1">Fresh in every sip</p>
            </div>
          </div>

          <a
            href="/about"
            className="inline-flex items-center gap-3 mt-10 bg-[#241710] text-white px-8 py-4 rounded-full hover:bg-[#B77945] transition-all duration-300 group"
          >
            Discover Our Story
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

      </div>
    </section>
  )
}

export default OurStory
