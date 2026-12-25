
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    id: 1,
    name: 'Amelia Fernando',
    role: 'Regular Customer',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    review: 'Absolutely love the atmosphere and the coffee! The caramel macchiato is my favourite. Every visit feels special.',
  },
  {
    id: 2,
    name: 'Daniel Perera',
    role: 'Coffee Enthusiast',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    review: 'Beautiful coffee, friendly service and such a lovely experience. This has quickly become my favourite coffee spot!',
  },
  {
    id: 3,
    name: 'Sofia Jayawardena',
    role: 'Happy Customer',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150',
    review: 'The iced latte is incredible! I also love the aesthetic and peaceful atmosphere. Definitely coming back again.',
  },
]

function Testimonials() {
  return (
    <section className="bg-white py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[#B77945] uppercase tracking-[0.3em] text-xs font-semibold mb-4">
            Words from our coffee lovers
          </p>

          <h2 className="font-serif text-4xl md:text-5xl text-[#241710]">
            Little moments, <span className="italic text-[#B77945]">big love.</span>
          </h2>

          <p className="mt-5 text-[#8B6B55] max-w-xl mx-auto leading-7">
            Nothing makes us happier than knowing our coffee
            brings a smile to someone's day.
          </p>
        </motion.div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="relative bg-[#F5EBDD]/60 p-8 rounded-3xl border border-[#B77945]/10"
            >
              <Quote size={35} className="text-[#B77945]/30 mb-5" />

              <div className="flex gap-1 mb-5 text-[#B77945]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={15} fill="currentColor" />
                ))}
              </div>

              <p className="text-[#705C4E] leading-8 text-sm min-h-32">
                "{review.review}"
              </p>

              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-[#B77945]/15">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-semibold text-[#241710] text-sm">
                    {review.name}
                  </h3>
                  <p className="text-xs text-[#8B6B55] mt-1">
                    {review.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="text-center mt-14">
          <p className="font-serif italic text-xl text-[#8B6B55]">
            "Every cup tastes better when shared with love."
          </p>
        </div>

      </div>
    </section>
  )
}

export default Testimonials
