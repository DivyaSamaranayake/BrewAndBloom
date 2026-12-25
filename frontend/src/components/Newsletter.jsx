
import { useState } from 'react'
import toast from 'react-hot-toast'
import { ArrowRight } from 'lucide-react'

function Newsletter() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()

    if (!email.trim()) {
      toast.error('Please enter your email address.')
      return
    }

    toast.success('Thank you for subscribing!')
    setEmail('')
  }

  return (
    <section className="bg-[#241710] py-20 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto text-center">

        <p className="text-[#D9A56E] uppercase tracking-[0.3em] text-xs font-semibold mb-5">
          Stay Connected
        </p>

        <h2 className="font-serif text-3xl md:text-5xl text-[#F5EBDD]">
          A Little Coffee Love,
          <span className="italic text-[#D9A56E]"> In Your Inbox.</span>
        </h2>

        <p className="text-[#C5B5A5] mt-6 max-w-xl mx-auto leading-7">
          Subscribe to receive our latest coffee creations, special offers,
          and little moments of inspiration.
        </p>

        <form
          onSubmit={handleSubscribe}
          className="mt-10 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-4 text-white placeholder:text-[#BBA997] outline-none focus:border-[#D9A56E]"
          />

          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-[#B77945] text-white px-7 py-4 rounded-full hover:bg-[#D9A56E] transition-all"
          >
            Subscribe
            <ArrowRight size={18} />
          </button>
        </form>

        <p className="text-xs text-[#A99583] mt-5">
          No spam, just good coffee and good vibes.
        </p>

      </div>
    </section>
  )
}

export default Newsletter
