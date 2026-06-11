import { useEffect, useState } from "react"
import { Atom } from "react-loading-indicators"
import { useDispatch } from "react-redux"
import { useParams } from "react-router-dom"
import { addToCart } from "../features/cart/cartSlice"

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const dispatch = useDispatch()

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/" + id)
      .then(res => {
        if (!res.ok) throw new Error("Network error!")
        return res.json()
      })
      .then(data => {
        setProduct(data)
        setLoading(false)
        setError(false)
      })
      .catch(err => {
        console.log(err)
        setProduct({})
        setLoading(false)
        setError(true)
      })
  }, [id])

  if (loading) {
    return (
      <section className="w-full h-screen flex justify-center items-center bg-[#FFF2DF]">
        <Atom color="#3E2522" size="large" text="" textColor="" />
      </section>
    )
  }

  if (error) {
    return (
      <section className="w-full h-screen flex justify-center items-center bg-[#FFF2DF]">
        <p className="text-[#8C6E63] text-lg font-semibold">
          Failed to load product. Please try again later.
        </p>
      </section>
    )
  }

  return (
    <section className="2xl:container mx-auto px-6 py-10 bg-[#FFF2DF]">
      <div className="bg-[#ffE0B2] rounded-3xl shadow-2xl overflow-hidden flex flex-col sm:flex-row gap-8 p-6 hover:shadow-[#3E2522]/30 transition-all duration-300">
        
        {/* Image */}
        <div className="sm:w-1/3 flex items-center justify-center bg-[#FFF2DF] rounded-2xl p-4 hover:scale-105 transition-transform duration-300">
          <img
            src={product.image}
            alt={product.title}
            className="w-48 h-48 object-contain"
          />
        </div>

        {/* Details */}
        <div className="sm:w-2/3 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#3E2522]">{product.title}</h2>
            <p className="mt-4 text-[#8C6E63] text-base leading-relaxed">
              {product.description}
            </p>
            <p className="mt-6 text-2xl font-extrabold text-[#D3A376]">
              ${product.price}
            </p>
          </div>

          <button
            onClick={() => dispatch(addToCart(product))}
            className="mt-6 w-fit bg-[#3E2522] hover:bg-[#8C6E63] text-[#FFF2DF] font-semibold px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300"
          >
            Add to Cart 🛒
          </button>
        </div>
      </div>
    </section>
  )
}