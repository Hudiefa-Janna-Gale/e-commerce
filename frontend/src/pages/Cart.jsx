import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { money } from '../lib/format.js'
import { TrashIcon, ArrowRightIcon, CartIcon } from '../components/icons.jsx'

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal, count } = useCart()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  function goToCheckout() {
    navigate(isAuthenticated ? '/checkout' : '/login', {
      state: isAuthenticated ? undefined : { from: '/checkout' },
    })
  }

  if (items.length === 0) {
    return (
      <div className="container-x py-24 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/5 text-white/40">
          <CartIcon size={28} />
        </div>
        <h1 className="mt-6 text-2xl font-semibold tracking-tight">Your cart is empty</h1>
        <p className="mt-2 text-white/40">Discover something worth keeping.</p>
        <Link to="/shop" className="btn-gold mt-8">Browse the store</Link>
      </div>
    )
  }

  const shipping = 0
  const total = subtotal + shipping

  return (
    <div className="container-x py-12">
      <h1 className="text-4xl font-semibold tracking-tightest">Your cart</h1>
      <p className="mt-2 text-white/40">{count} item{count !== 1 ? 's' : ''}</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        {/* Items */}
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="card flex gap-4 p-4">
              <Link
                to={`/product/${item.id}`}
                className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-night-800"
              >
                {item.imageUrl && (
                  <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                )}
              </Link>

              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <Link to={`/product/${item.id}`} className="font-medium tracking-tight hover:text-gold-400">
                    {item.name}
                  </Link>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-white/40 transition-colors hover:text-red-400"
                    aria-label="Remove"
                  >
                    <TrashIcon size={18} />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-white/15">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="h-8 w-8 text-white/60 hover:text-white"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, Math.min(item.quantity + 1, item.stock))}
                      className="h-8 w-8 text-white/60 hover:text-white"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-gold-400">{money(Number(item.price) * item.quantity)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside className="h-fit lg:sticky lg:top-24">
          <div className="card p-6">
            <h2 className="text-lg font-semibold tracking-tight">Order summary</h2>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between text-white/60">
                <span>Subtotal</span>
                <span className="text-white/90">{money(subtotal)}</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>Shipping</span>
                <span className="text-gold-400">Free</span>
              </div>
              <div className="my-3 h-px bg-white/10" />
              <div className="flex justify-between text-base font-medium">
                <span>Total</span>
                <span>{money(total)}</span>
              </div>
            </div>
            <button onClick={goToCheckout} className="btn-gold mt-6 w-full">
              Checkout <ArrowRightIcon size={18} />
            </button>
            <Link to="/shop" className="mt-3 block text-center text-sm text-white/40 hover:text-white">
              Continue shopping
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
