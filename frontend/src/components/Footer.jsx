
function Footer() {
  return (
    <footer className="bg-[#1B120D] text-[#F5EBDD] pt-20 pb-8 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">

        {/* Four Column Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">

          {/* Column 1 - Brand */}
          <div>
            <a href="/" className="font-serif text-3xl font-bold">
              Brew <span className="text-[#B77945]">&</span> Bloom.
            </a>

            <p className="text-[#BBA997] text-sm leading-7 mt-6 max-w-xs">
              Creating beautiful coffee moments, one cup at a time.
              Come for the coffee, stay for the feeling.
            </p>

            <div className="flex gap-4 mt-7">
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#B77945] transition-all font-bold text-sm"
              >
                IG
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#B77945] transition-all font-bold text-sm"
              >
                X
              </a>
            </div>
          </div>

          {/* Column 2 - Explore */}
          <div>
            <h3 className="font-serif text-xl mb-7">Explore</h3>

            <ul className="space-y-4 text-sm text-[#BBA997]">
              <li><a href="/" className="hover:text-[#D9A56E] transition-colors">Home</a></li>
              <li><a href="/menu" className="hover:text-[#D9A56E] transition-colors">Our Menu</a></li>
              <li><a href="/shop" className="hover:text-[#D9A56E] transition-colors">Coffee Shop</a></li>
              <li><a href="/about" className="hover:text-[#D9A56E] transition-colors">Our Story</a></li>
              <li><a href="/contact" className="hover:text-[#D9A56E] transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3 - Customer Care */}
          <div>
            <h3 className="font-serif text-xl mb-7">Customer Care</h3>

            <ul className="space-y-4 text-sm text-[#BBA997]">
              <li><a href="/account" className="hover:text-[#D9A56E] transition-colors">My Account</a></li>
              <li><a href="/cart" className="hover:text-[#D9A56E] transition-colors">Shopping Cart</a></li>
              <li><a href="/orders" className="hover:text-[#D9A56E] transition-colors">My Orders</a></li>
              <li><a href="/faq" className="hover:text-[#D9A56E] transition-colors">FAQs</a></li>
              <li><a href="/privacy" className="hover:text-[#D9A56E] transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <h3 className="font-serif text-xl mb-7">Get in Touch</h3>

            <div className="space-y-5 text-sm text-[#BBA997]">
              <p className="leading-7">
                Your favourite coffee destination.
              </p>

              <p>
                +94 XX XXX XXXX
              </p>

              <p className="break-words">
                hello@brewandbloom.com
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-xs text-[#A99583]">
            © {new Date().getFullYear()} Brew & Bloom. All rights reserved.
          </p>

          <p className="text-xs text-[#A99583]">
            Made with ♥ and coffee.
          </p>

        </div>

      </div>
    </footer>
  )
}

export default Footer
