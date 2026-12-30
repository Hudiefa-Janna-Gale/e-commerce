import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="container-x py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
          <div className="max-w-xs">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-gold-500" />
              <span className="text-lg font-semibold tracking-tightest">Nightfold</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/40">
              A curated store for premium technology. Designed for people who care
              about the details.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3">
            <div>
              <p className="mb-3 text-xs uppercase tracking-wider text-white/30">Shop</p>
              <ul className="space-y-2 text-white/60">
                <li><Link to="/shop" className="hover:text-white">All products</Link></li>
                <li><Link to="/shop?category=Audio" className="hover:text-white">Audio</Link></li>
                <li><Link to="/shop?category=Computers" className="hover:text-white">Computers</Link></li>
              </ul>
            </div>
            <div>
              <p className="mb-3 text-xs uppercase tracking-wider text-white/30">Account</p>
              <ul className="space-y-2 text-white/60">
                <li><Link to="/orders" className="hover:text-white">My orders</Link></li>
                <li><Link to="/cart" className="hover:text-white">Cart</Link></li>
                <li><Link to="/login" className="hover:text-white">Sign in</Link></li>
              </ul>
            </div>
            <div>
              <p className="mb-3 text-xs uppercase tracking-wider text-white/30">Company</p>
              <ul className="space-y-2 text-white/60">
                <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
                <li><span className="cursor-default">About</span></li>
                <li><span className="cursor-default">Privacy</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-white/30">
          © {new Date().getFullYear()} Nightfold. Built with React, Spring Boot & PostgreSQL.
        </div>
      </div>
    </footer>
  )
}
