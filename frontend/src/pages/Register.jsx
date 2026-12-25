
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Coffee,
  UserPlus,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match!')
      return
    }

    if (formData.password.length < 8) {
      toast.error('Password must contain at least 8 characters.')
      return
    }

    toast.success('Registration form submitted successfully!')

    console.log('Registration Details:', formData)
  }

  return (
    <main className="min-h-screen bg-[#F5EBDD] flex items-center justify-center p-6">

      <div className="max-w-6xl w-full bg-white rounded-[2rem] overflow-hidden shadow-xl grid lg:grid-cols-2">

        {/* Left Image Section */}
        <div className="relative hidden lg:block min-h-[750px]">

          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200"
            alt="Freshly prepared coffee"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-[#241710]/55" />

          <div className="relative z-10 h-full flex flex-col justify-between p-12 text-white">

            <Link to="/" className="font-serif text-3xl font-bold">
              Brew <span className="text-[#D6A77C]">&</span> Bloom.
            </Link>

            <div>
              <Coffee size={42} className="text-[#D6A77C] mb-6" />

              <h2 className="font-serif text-5xl leading-tight mb-6">
                A little coffee,
                <span className="block italic text-[#D6A77C]">
                  a lot of happiness.
                </span>
              </h2>

              <p className="text-white/80 leading-8 max-w-md">
                Join the Brew & Bloom family and make every coffee
                moment a little more special.
              </p>
            </div>

            <p className="text-sm text-white/70">
              Brew with Love. Bloom with Joy.
            </p>

          </div>
        </div>

        {/* Right Registration Form */}
        <div className="flex items-center justify-center p-8 md:p-14 lg:p-16">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="w-full max-w-md"
          >

            {/* Mobile Logo */}
            <Link
              to="/"
              className="lg:hidden block font-serif text-2xl font-bold text-[#241710] mb-10"
            >
              Brew <span className="text-[#B77945]">&</span> Bloom.
            </Link>

            <p className="uppercase tracking-[0.3em] text-xs text-[#B77945] font-semibold mb-5">
              Join Our Community
            </p>

            <h1 className="font-serif text-4xl md:text-5xl mb-4">
              Create Account
            </h1>

            <p className="text-[#8B7B70] mb-8">
              Create your account and discover your favourite coffee moments.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B77945]"
                  />

                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full border border-[#241710]/15 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-[#B77945] transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B77945]"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full border border-[#241710]/15 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-[#B77945] transition-colors"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Password
                </label>

                <div className="relative">
                  <Lock
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B77945]"
                  />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    required
                    minLength={8}
                    className="w-full border border-[#241710]/15 rounded-xl pl-12 pr-12 py-4 outline-none focus:border-[#B77945] transition-colors"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8B7B70] hover:text-[#B77945]"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Confirm Password
                </label>

                <div className="relative">
                  <Lock
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B77945]"
                  />

                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    required
                    minLength={8}
                    className="w-full border border-[#241710]/15 rounded-xl pl-12 pr-12 py-4 outline-none focus:border-[#B77945] transition-colors"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8B7B70] hover:text-[#B77945]"
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* Register Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-[#241710] text-white py-4 rounded-full font-medium hover:bg-[#B77945] transition-all duration-300 group"
              >
                <UserPlus size={18} />
                Create Account
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>

            </form>

            {/* Login Link */}
            <p className="text-center text-sm text-[#8B7B70] mt-8">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-[#B77945] font-semibold hover:underline"
              >
                Sign In
              </Link>
            </p>

            <div className="text-center mt-8">
              <Link
                to="/"
                className="text-sm text-[#8B7B70] hover:text-[#B77945] transition-colors"
              >
                ← Back to Home
              </Link>
            </div>

          </motion.div>
        </div>

      </div>
    </main>
  )
}

export default Register
