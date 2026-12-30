import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import client from '../api/client.js'
import { useCart } from '../context/CartContext.jsx'
import { money } from '../lib/format.js'
import { CartIcon, CheckIcon, ArrowRightIcon } from '../components/icons.jsx'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    setLoading(true)
    setError(false)
    client
      .get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [id])

  function handleAdd() {
    addItem(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  function buyNow() {
    addItem(product, qty)
    navigate('/cart')
  }

  if (loading) {
    return (
      <div className="container-x py-12">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-2xl bg-night-800" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 animate-pulse rounded bg-night-800" />
            <div className="h-6 w-1/3 animate-pulse rounded bg-night-800" />
            <div className="h-24 animate-pulse rounded bg-night-800" />
          </div>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="text-2xl font-semibold">Product not found</h1>
        <Link to="/shop" className="btn-ghost mt-6">Back to store</Link>
      </div>
    )
  }

  const soldOut = product.stock <= 0

  return (
    <div className="container-x py-12">
      <nav className="mb-8 flex items-center gap-2 text-sm text-white/40">
        <Link to="/shop" className="hover:text-white">Store</Link>
        <span>/</span>
        <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-white">
          {product.category}
        </Link>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-night-800">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} className="aspect-square w-full object-cover" />
          ) : (
            <div className="flex aspect-square items-center justify-center text-white/20">No image</div>
          )}
        </div>

        <div className="flex flex-col">
          <span className="w-fit rounded-full border border-white/10 px-3 py-1 text-xs tracking-tight text-white/50">
            {product.category}
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-tightest">{product.name}</h1>
          <p className="mt-3 text-2xl text-gold-400">{money(product.price)}</p>

          <p className="mt-6 leading-relaxed text-white/50">
            {product.description || 'No description provided.'}
          </p>

          <div className="mt-6 text-sm">
            {soldOut ? (
              <span className="text-red-400">Currently sold out</span>
            ) : (
              <span className="text-white/50">{product.stock} in stock</span>
            )}
          </div>

          {!soldOut && (
            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center rounded-full border border-white/15">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="h-11 w-11 text-lg text-white/60 hover:text-white"
                >
                  −
                </button>
                <span className="w-10 text-center text-sm">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  className="h-11 w-11 text-lg text-white/60 hover:text-white"
                >
                  +
                </button>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button onClick={handleAdd} disabled={soldOut} className="btn-ghost flex-1">
              {added ? (
                <>
                  <CheckIcon size={18} /> Added to cart
                </>
              ) : (
                <>
                  <CartIcon size={18} /> Add to cart
                </>
              )}
            </button>
            <button onClick={buyNow} disabled={soldOut} className="btn-gold flex-1">
              Buy now <ArrowRightIcon size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
