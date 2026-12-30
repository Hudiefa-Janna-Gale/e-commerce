import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import { CartIcon, UserIcon, MenuIcon, CloseIcon } from './icons.jsx'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const { count } = useCart()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  function handleLogout() {
    logout()
    setOpen(false)
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-night-950/70 backdrop-blur-xl">
      <nav className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="h-2 w-2 rounded-full bg-gold-500 shadow-glow" />
          <span className="text-lg font-semibold tracking-tightest">Nightfold</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `text-sm tracking-tight transition-colors ${
                  isActive ? 'text-white' : 'text-white/50 hover:text-white'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          {isAdmin && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `text-sm tracking-tight transition-colors ${
                  isActive ? 'text-gold-400' : 'text-gold-500/70 hover:text-gold-400'
                }`
              }
            >
              Admin
            </NavLink>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/cart"
            className="relative rounded-full p-2.5 text-white/80 transition-colors hover:bg-white/5 hover:text-white"
            aria-label="Cart"
          >
            <CartIcon size={20} />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-500 px-1 text-[10px] font-bold text-night-950">
                {count}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="hidden items-center gap-2 md:flex">
              <Link
                to="/orders"
                className="flex items-center gap-2 rounded-full px-3 py-2 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
              >
                <UserIcon size={18} />
                <span className="max-w-24 truncate">{user.name}</span>
              </Link>
              <button onClick={handleLogout} className="btn-ghost px-4 py-2 text-xs">
                Log out
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Link to="/login" className="btn-ghost px-4 py-2 text-xs">
                Sign in
              </Link>
              <Link to="/register" className="btn-gold px-4 py-2 text-xs">
                Join
              </Link>
            </div>
          )}

          <button
            className="rounded-full p-2.5 text-white/80 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-night-900 md:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-white/80 hover:bg-white/5"
              >
                {l.label}
              </NavLink>
            ))}
            {isAdmin && (
              <NavLink
                to="/admin"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-gold-400 hover:bg-white/5"
              >
                Admin
              </NavLink>
            )}
            <div className="my-2 h-px bg-white/10" />
            {isAuthenticated ? (
              <>
                <NavLink
                  to="/orders"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm text-white/80 hover:bg-white/5"
                >
                  My orders
                </NavLink>
                <button
                  onClick={handleLogout}
                  className="rounded-lg px-3 py-3 text-left text-sm text-white/80 hover:bg-white/5"
                >
                  Log out
                </button>
              </>
            ) : (
              <div className="flex gap-2 px-1 pt-1">
                <Link to="/login" onClick={() => setOpen(false)} className="btn-ghost flex-1">
                  Sign in
                </Link>
                <Link to="/register" onClick={() => setOpen(false)} className="btn-gold flex-1">
                  Join
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
