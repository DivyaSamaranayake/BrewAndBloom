import { motion } from 'framer-motion'
import {
  ArrowDown,
  Coffee,
  Mail,
  Phone,
  MapPin,
  Clock,
} from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

function Contact() {
      const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    toast.success('Thank you! Your message has been received.')

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    })
  }

  return (
    <main className="bg-[#F5EBDD] text-[#241710]">

      {/* Contact Hero Section */}
      <section className="relative min-h-[65vh] flex items-center overflow-hidden px-6 lg:px-20">

        <div className="absolute top-10 right-10 w-72 h-72 bg-[#B77945]/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center py-20">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="uppercase tracking-[0.3em] text-sm text-[#B77945] font-semibold mb-6">
              We'd Love to Hear From You
            </p>

            <h1 className="font-serif text-5xl md:text-7xl leading-tight mb-8">
              Let's Start a
              <span className="block italic text-[#B77945]">
                Conversation.
              </span>
            </h1>

            <p className="text-[#6B5B50] text-lg leading-8 max-w-lg mb-10">
              Have a question, a suggestion, or simply want to say hello?
              We'd love to hear from you. Drop us a message and let's
              make something wonderful happen.
            </p>

            <a
              href="#contact-details"
              className="inline-flex items-center gap-3 bg-[#241710] text-white px-8 py-4 rounded-full hover:bg-[#B77945] transition-all duration-300"
            >
              Get in Touch
              <ArrowDown size={18} />
            </a>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="rounded-[180px_180px_20px_20px] overflow-hidden h-[450px] md:h-[520px]">
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000"
                alt="Beautiful coffee and warm cafe atmosphere"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4">
              <div className="bg-[#F5EBDD] p-3 rounded-full">
                <Coffee size={26} className="text-[#B77945]" />
              </div>

              <div>
                <p className="font-serif text-xl font-bold">
                  Let's Connect
                </p>
                <p className="text-sm text-[#8B7B70]">
                  Good things start here.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

            {/* Contact Information Section */}
      <section
        id="contact-details"
        className="py-24 px-6 lg:px-20 bg-white"
      >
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
              Get in Touch
            </p>

            <h2 className="font-serif text-4xl md:text-5xl mb-6">
              We'd Love to
              <span className="italic text-[#B77945]"> Connect.</span>
            </h2>

            <p className="text-[#6B5B50] leading-8">
              Whether it's a question, feedback, or just a friendly hello,
              we're always happy to hear from you.
            </p>
          </motion.div>

          {/* Contact Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Email */}
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-[#F5EBDD] p-8 rounded-3xl text-center hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-white flex items-center justify-center">
                <Mail size={27} className="text-[#B77945]" />
              </div>

              <h3 className="font-serif text-xl mb-3">Email Us</h3>

              <p className="text-[#6B5B50] text-sm mb-3">
                Have a question?
              </p>

              <a
                href="mailto:hello@brewandbloom.com"
                className="text-[#B77945] text-sm font-medium hover:underline"
              >
                hello@brewandbloom.com
              </a>
            </motion.div>

            {/* Phone */}
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-[#F5EBDD] p-8 rounded-3xl text-center hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-white flex items-center justify-center">
                <Phone size={27} className="text-[#B77945]" />
              </div>

              <h3 className="font-serif text-xl mb-3">Call Us</h3>

              <p className="text-[#6B5B50] text-sm mb-3">
                We'd love to talk.
              </p>

              <a
                href="tel:+94112345678"
                className="text-[#B77945] text-sm font-medium hover:underline"
              >
                +94 11 234 5678
              </a>
            </motion.div>

            {/* Location */}
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-[#F5EBDD] p-8 rounded-3xl text-center hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-white flex items-center justify-center">
                <MapPin size={27} className="text-[#B77945]" />
              </div>

              <h3 className="font-serif text-xl mb-3">Find Us</h3>

              <p className="text-[#6B5B50] text-sm mb-3">
                Come say hello.
              </p>

              <p className="text-[#B77945] text-sm font-medium">
                Colombo, Sri Lanka
              </p>
            </motion.div>

            {/* Opening Hours */}
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-[#F5EBDD] p-8 rounded-3xl text-center hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-white flex items-center justify-center">
                <Clock size={27} className="text-[#B77945]" />
              </div>

              <h3 className="font-serif text-xl mb-3">Opening Hours</h3>

              <p className="text-[#6B5B50] text-sm mb-3">
                Every day
              </p>

              <p className="text-[#B77945] text-sm font-medium">
                8:00 AM – 8:00 PM
              </p>
            </motion.div>

          </div>
        </div>
      </section>

            {/* Contact Form Section */}
      <section className="py-24 px-6 lg:px-20 bg-[#F5EBDD]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="uppercase tracking-[0.3em] text-sm text-[#B77945] font-semibold mb-5">
              Send Us a Message
            </p>

            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-7">
              Have Something
              <span className="block italic text-[#B77945]">
                on Your Mind?
              </span>
            </h2>

            <p className="text-[#6B5B50] leading-8 mb-10">
              We're always happy to hear from our coffee community.
              Whether you have a question, feedback, or a special request,
              send us a message.
            </p>

            <div className="rounded-3xl overflow-hidden h-[300px]">
              <img
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1000"
                alt="Coffee being prepared by a barista"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-sm"
          >
            <h3 className="font-serif text-3xl mb-8">
              Send a Little Note
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full border border-[#241710]/15 rounded-xl px-5 py-4 outline-none focus:border-[#B77945] transition-colors"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-[#241710]/15 rounded-xl px-5 py-4 outline-none focus:border-[#B77945] transition-colors"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  required
                  className="w-full border border-[#241710]/15 rounded-xl px-5 py-4 outline-none focus:border-[#B77945] transition-colors"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="5"
                  required
                  className="w-full border border-[#241710]/15 rounded-xl px-5 py-4 outline-none focus:border-[#B77945] transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#241710] text-white py-4 rounded-full font-medium hover:bg-[#B77945] transition-colors duration-300"
              >
                Send Message
              </button>

            </form>
          </motion.div>

        </div>
      </section>

            {/* Visit Us Section */}
      <section className="py-24 px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* Location Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden h-[450px]">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1000"
                alt="Cozy coffee shop interior"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="absolute -bottom-6 -right-6 bg-[#B77945] text-white p-7 rounded-2xl shadow-xl">
              <MapPin size={28} className="mb-3" />
              <p className="font-serif text-xl">Colombo, Sri Lanka</p>
              <p className="text-sm text-white/80 mt-1">
                We'd love to welcome you.
              </p>
            </div>
          </motion.div>

          {/* Visit Information */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="uppercase tracking-[0.3em] text-sm text-[#B77945] font-semibold mb-5">
              Come Spend Some Time With Us
            </p>

            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-7">
              Your Little
              <span className="block italic text-[#B77945]">
                Coffee Escape.
              </span>
            </h2>

            <p className="text-[#6B5B50] leading-8 mb-10">
              Sometimes all you need is a good cup of coffee and a
              comfortable place to slow down. We'd love to make that
              moment special for you.
            </p>

            {/* Opening Hours */}
            <div className="bg-[#F5EBDD] p-8 rounded-3xl">

              <div className="flex items-center gap-3 mb-6">
                <div className="bg-white p-3 rounded-full">
                  <Clock size={24} className="text-[#B77945]" />
                </div>

                <h3 className="font-serif text-2xl">
                  Opening Hours
                </h3>
              </div>

              <div className="space-y-4 text-[#6B5B50]">

                <div className="flex justify-between border-b border-[#241710]/10 pb-3">
                  <span>Monday – Friday</span>
                  <span className="font-medium text-[#241710]">
                    8:00 AM – 8:00 PM
                  </span>
                </div>

                <div className="flex justify-between border-b border-[#241710]/10 pb-3">
                  <span>Saturday</span>
                  <span className="font-medium text-[#241710]">
                    8:00 AM – 9:00 PM
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-medium text-[#241710]">
                    9:00 AM – 7:00 PM
                  </span>
                </div>

              </div>

            </div>

            <p className="text-sm text-[#8B7B70] mt-5">
              *These are sample opening hours and can be updated later.
            </p>

          </motion.div>

        </div>
      </section>

            {/* Final Social Media Section */}
      <section className="relative overflow-hidden py-24 px-6 bg-[#241710] text-white">

        <div className="absolute top-0 right-0 w-80 h-80 bg-[#B77945]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#B77945]/10 rounded-full blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-3xl mx-auto text-center"
        >
          <Coffee size={42} className="mx-auto mb-7 text-[#B77945]" />

          <p className="uppercase tracking-[0.3em] text-sm text-[#D6A77C] font-semibold mb-6">
            Stay Connected
          </p>

          <h2 className="font-serif text-4xl md:text-6xl leading-tight mb-7">
            Let's Be
            <span className="block italic text-[#D6A77C]">
              Coffee Friends.
            </span>
          </h2>

          <p className="text-white/70 leading-8 text-lg mb-10 max-w-xl mx-auto">
            Follow our journey, discover your next favourite drink,
            and stay connected with all things Brew & Bloom.
          </p>

          <div className="flex flex-wrap justify-center gap-4">

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border border-white/30 hover:bg-[#B77945] hover:border-[#B77945] transition-all duration-300"
            >
              Instagram
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border border-white/30 hover:bg-[#B77945] hover:border-[#B77945] transition-all duration-300"
            >
              Facebook
            </a>

          </div>

        </motion.div>
      </section>

    </main>
  )
}

export default Contact