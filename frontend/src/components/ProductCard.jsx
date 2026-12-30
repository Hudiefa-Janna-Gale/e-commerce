import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { money } from '../lib/format.js'
import { PlusIcon } from './icons.jsx'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const soldOut = product.stock <= 0

  return (
    <div className="group card overflow-hidden transition-all duration-500 hover:border-white/20 hover:shadow-card">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-night-800">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-white/20">No image</div>
          )}
          <span className="absolute left-3 top-3 rounded-full bg-night-950/70 px-3 py-1 text-[11px] font-medium tracking-tight text-white/70 backdrop-blur">
            {product.category}
          </span>
          {soldOut && (
            <span className="absolute right-3 top-3 rounded-full bg-red-500/90 px-3 py-1 text-[11px] font-semibold text-white">
              Sold out
            </span>
          )}
        </div>
      </Link>

      <div className="flex items-center justify-between gap-3 p-4">
        <div className="min-w-0">
          <Link to={`/product/${product.id}`}>
            <h3 className="truncate text-sm font-medium tracking-tight text-white/90 hover:text-white">
              {product.name}
            </h3>
          </Link>
          <p className="mt-0.5 text-sm text-gold-400">{money(product.price)}</p>
        </div>
        <button
          onClick={() => addItem(product)}
          disabled={soldOut}
          aria-label="Add to cart"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-white/80 transition-all hover:bg-gold-500 hover:text-night-950 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white/5 disabled:hover:text-white/80"
        >
          <PlusIcon size={18} />
        </button>
      </div>
    </div>
  )
}
