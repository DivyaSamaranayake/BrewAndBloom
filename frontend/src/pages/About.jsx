import { motion } from 'framer-motion'
import {
  ArrowRight,
  Coffee,
  Heart,
  Users,
  Leaf,
  Sparkles,
  HandHeart,
  Smile,
} from 'lucide-react'
import { Link } from 'react-router-dom'

function About() {
  return (
    <main className="bg-[#F5EBDD] text-[#241710]">

      {/* Hero Section */}
      <section className="relative min-h-[75vh] flex items-center overflow-hidden px-6 lg:px-20">

        {/* Background Decoration */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-[#B77945]/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center py-20">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="uppercase tracking-[0.3em] text-sm text-[#B77945] font-semibold mb-6">
              A Little About Us
            </p>

            <h1 className="font-serif text-5xl md:text-7xl leading-tight mb-8">
              More Than
              <span className="block italic text-[#B77945]">
                Just Coffee.
              </span>
            </h1>

            <p className="text-[#6B5B50] text-lg leading-8 max-w-lg mb-10">
              At Brew & Bloom, we believe every cup tells a story.
              From carefully selected beans to the warmth of every
              little detail, we're here to make your everyday moments
              feel special.
            </p>

            <Link
              to="/menu"
              className="inline-flex items-center gap-3 bg-[#241710] text-white px-8 py-4 rounded-full hover:bg-[#B77945] transition-all duration-300 group"
            >
              Explore Our Menu
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="rounded-[180px_180px_20px_20px] overflow-hidden h-[450px] md:h-[550px]">
              <img
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1000"
                alt="Warm and welcoming coffee shop"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4">
              <div className="bg-[#F5EBDD] p-3 rounded-full">
                <Coffee size={26} className="text-[#B77945]" />
              </div>
              <div>
                <p className="font-serif text-xl font-bold">Brew with Love</p>
                <p className="text-sm text-[#8B7B70]">Bloom with Joy.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

            {/* Our Story Section */}
      <section className="py-24 px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          {/* Story Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden h-[400px]">
              <img
                src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1000"
                alt="Barista preparing a fresh cup of coffee"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="absolute -bottom-5 -right-5 bg-[#B77945] text-white p-6 rounded-2xl shadow-lg">
              <p className="font-serif text-3xl italic">Every cup</p>
              <p className="text-sm tracking-widest uppercase mt-1">
                Has a story
              </p>
            </div>
          </motion.div>

          {/* Story Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="uppercase tracking-[0.3em] text-sm text-[#B77945] font-semibold mb-5">
              Where It All Began
            </p>

            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-7">
              A Love Story
              <span className="block italic text-[#B77945]">
                Brewed Slowly.
              </span>
            </h2>

            <p className="text-[#6B5B50] leading-8 mb-5">
              Brew & Bloom was created from a simple love for coffee
              and the little moments that make life beautiful.
            </p>

            <p className="text-[#6B5B50] leading-8 mb-5">
              We believe a great coffee experience is about more than
              what's inside the cup. It's about the aroma, the atmosphere,
              the conversations, and the memories created along the way.
            </p>

            <p className="text-[#6B5B50] leading-8">
              That's why we focus on thoughtful details, quality
              ingredients, and creating a welcoming experience with
              every visit.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="w-12 h-[2px] bg-[#B77945]" />
              <p className="font-serif italic text-xl text-[#B77945]">
                Made with warmth. Served with love.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

            {/* Our Philosophy Section */}
      <section className="py-24 px-6 lg:px-20 bg-[#F5EBDD]">
        <div className="max-w-7xl mx-auto">

          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="uppercase tracking-[0.3em] text-sm text-[#B77945] font-semibold mb-5">
              What We Believe
            </p>

            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-6">
              Our Philosophy,
              <span className="italic text-[#B77945]"> Our Passion.</span>
            </h2>

            <p className="text-[#6B5B50] leading-8">
              Great coffee is never just about coffee. It's about the
              care, creativity, and connection behind every cup.
            </p>
          </motion.div>

          {/* Philosophy Cards */}
          <div className="grid md:grid-cols-3 gap-8">

            {/* Card 1 */}
            <motion.div
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-10 rounded-3xl text-center shadow-sm hover:shadow-xl"
            >
              <div className="w-20 h-20 mx-auto mb-7 rounded-full bg-[#F5EBDD] flex items-center justify-center">
                <Coffee size={34} className="text-[#B77945]" />
              </div>

              <h3 className="font-serif text-2xl mb-4">
                Quality First
              </h3>

              <p className="text-[#6B5B50] leading-7">
                We believe every great cup starts with quality ingredients
                and carefully selected coffee beans.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-10 rounded-3xl text-center shadow-sm hover:shadow-xl"
            >
              <div className="w-20 h-20 mx-auto mb-7 rounded-full bg-[#F5EBDD] flex items-center justify-center">
                <Heart size={34} className="text-[#B77945]" />
              </div>

              <h3 className="font-serif text-2xl mb-4">
                Made with Care
              </h3>

              <p className="text-[#6B5B50] leading-7">
                Every drink is prepared with attention, creativity,
                and a genuine passion for coffee.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-10 rounded-3xl text-center shadow-sm hover:shadow-xl"
            >
              <div className="w-20 h-20 mx-auto mb-7 rounded-full bg-[#F5EBDD] flex items-center justify-center">
                <Users size={34} className="text-[#B77945]" />
              </div>

              <h3 className="font-serif text-2xl mb-4">
                Meaningful Moments
              </h3>

              <p className="text-[#6B5B50] leading-7">
                We want every visit to feel welcoming, comfortable,
                and worth remembering.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

            {/* Why Choose Us Section */}
      <section className="py-24 px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="uppercase tracking-[0.3em] text-sm text-[#B77945] font-semibold mb-5">
              The Brew & Bloom Difference
            </p>

            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-7">
              Little Details,
              <span className="block italic text-[#B77945]">
                Big Difference.
              </span>
            </h2>

            <p className="text-[#6B5B50] leading-8 mb-10">
              We believe the best coffee experiences come from
              thoughtful choices. From the ingredients we use to
              the way we serve you, every detail matters.
            </p>

            <div className="space-y-7">

              <div className="flex gap-5">
                <div className="w-12 h-12 shrink-0 rounded-full bg-[#F5EBDD] flex items-center justify-center text-[#B77945] font-serif text-xl">
                  01
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-2">
                    Carefully Selected Ingredients
                  </h3>
                  <p className="text-[#6B5B50] leading-7">
                    We value quality ingredients that make every
                    sip enjoyable.
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-12 h-12 shrink-0 rounded-full bg-[#F5EBDD] flex items-center justify-center text-[#B77945] font-serif text-xl">
                  02
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-2">
                    A Welcoming Experience
                  </h3>
                  <p className="text-[#6B5B50] leading-7">
                    We want every customer to feel comfortable,
                    appreciated, and welcome.
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-12 h-12 shrink-0 rounded-full bg-[#F5EBDD] flex items-center justify-center text-[#B77945] font-serif text-xl">
                  03
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-2">
                    Something for Every Mood
                  </h3>
                  <p className="text-[#6B5B50] leading-7">
                    From comforting classics to refreshing iced
                    drinks, there's always something to enjoy.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-[180px_180px_20px_20px] overflow-hidden h-[550px]">
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000"
                alt="Freshly prepared coffee"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
            </div>

            <div className="absolute top-10 -left-6 bg-[#B77945] text-white p-7 rounded-2xl shadow-lg">
              <p className="font-serif text-3xl italic">Made</p>
              <p className="text-sm tracking-widest uppercase">
                For your moments
              </p>
            </div>
          </motion.div>

        </div>
      </section>

            {/* Our Values Section */}
      <section className="py-24 px-6 lg:px-20 bg-[#F5EBDD]">
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="uppercase tracking-[0.3em] text-sm text-[#B77945] font-semibold mb-5">
              What Matters to Us
            </p>

            <h2 className="font-serif text-4xl md:text-5xl mb-6">
              The Values Behind
              <span className="block italic text-[#B77945]">
                Every Little Thing.
              </span>
            </h2>

            <p className="text-[#6B5B50] leading-8">
              These are the little principles that shape everything
              we do and every experience we create.
            </p>
          </motion.div>

          {/* Values Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Value 1 */}
            <motion.div
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-8 rounded-3xl text-center shadow-sm hover:shadow-xl"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#F5EBDD] flex items-center justify-center">
                <Leaf size={28} className="text-[#B77945]" />
              </div>

              <h3 className="font-serif text-xl mb-3">
                Thoughtful Choices
              </h3>

              <p className="text-[#6B5B50] text-sm leading-7">
                We believe in making thoughtful choices in the
                ingredients and experiences we offer.
              </p>
            </motion.div>

            {/* Value 2 */}
            <motion.div
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-8 rounded-3xl text-center shadow-sm hover:shadow-xl"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#F5EBDD] flex items-center justify-center">
                <Sparkles size={28} className="text-[#B77945]" />
              </div>

              <h3 className="font-serif text-xl mb-3">
                Creativity
              </h3>

              <p className="text-[#6B5B50] text-sm leading-7">
                We love bringing fresh ideas and little surprises
                into every coffee experience.
              </p>
            </motion.div>

            {/* Value 3 */}
            <motion.div
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-8 rounded-3xl text-center shadow-sm hover:shadow-xl"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#F5EBDD] flex items-center justify-center">
                <HandHeart size={28} className="text-[#B77945]" />
              </div>

              <h3 className="font-serif text-xl mb-3">
                Genuine Care
              </h3>

              <p className="text-[#6B5B50] text-sm leading-7">
                Every customer matters, and we aim to make every
                visit feel special.
              </p>
            </motion.div>

            {/* Value 4 */}
            <motion.div
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-8 rounded-3xl text-center shadow-sm hover:shadow-xl"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#F5EBDD] flex items-center justify-center">
                <Smile size={28} className="text-[#B77945]" />
              </div>

              <h3 className="font-serif text-xl mb-3">
                Happiness
              </h3>

              <p className="text-[#6B5B50] text-sm leading-7">
                We want every cup to bring a little comfort,
                joy, and happiness to your day.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

            {/* Final Call To Action */}
      <section className="relative overflow-hidden py-24 px-6 bg-[#241710] text-white">

        {/* Background Decorations */}
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#B77945]/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#B77945]/10 rounded-full blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-3xl mx-auto text-center"
        >
          <Coffee size={42} className="mx-auto mb-7 text-[#B77945]" />

          <p className="uppercase tracking-[0.3em] text-sm text-[#D6A77C] font-semibold mb-6">
            Your Next Favourite Cup Awaits
          </p>

          <h2 className="font-serif text-4xl md:text-6xl leading-tight mb-7">
            Let's Make Your
            <span className="block italic text-[#D6A77C]">
              Day a Little Sweeter.
            </span>
          </h2>

          <p className="text-white/70 leading-8 text-lg mb-10 max-w-xl mx-auto">
            Whether you need a morning pick-me-up or a little afternoon
            comfort, there's always something special waiting for you.
          </p>

          <Link
            to="/menu"
            className="inline-flex items-center gap-3 bg-[#B77945] text-white px-9 py-4 rounded-full font-medium hover:bg-white hover:text-[#241710] transition-all duration-300 group"
          >
            Discover Our Menu
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>

        </motion.div>
      </section>

    </main>
  )
}

export default About