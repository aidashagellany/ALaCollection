import { useEffect, useState } from "react"
import { Atom } from "react-loading-indicators"
import { Link } from "react-router-dom"



export default function HomePage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/products")
      .then((data) => {
        if (data.ok) {
          return data.json()
        } else {
          throw new Error('bug !')
        }
      })
      .then((data) => {
        console.log(data)
        setProducts(data)
        setLoading(false)
        setError(false)
      })
      .catch((error) => {
        console.log(error)
        setProducts([])
        setLoading(false)
        setError(true)
      })
  }, [])

  if (loading) {
    return (
      <section className="w-full h-screen flex justify-center items-center bg-[#FFF2DF]">
        <Atom color="#3E2522" size="large" text="" textColor="" />
      </section>
    )
  }

  if (error) {
    return (
      <section className="w-full h-screen flex flex-col justify-center items-center gap-4 text-center bg-[#FFF2DF]">
        <h2 className="text-2xl font-bold text-[#3E2522]">
          Failed to Load Data
        </h2>
        <p className="text-[#8C6E63]">
          Something went wrong while connecting to the server.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-5 py-2 bg-[#D3A376] text-[#3E2522] rounded-lg hover:bg-[#8C6E63] transition"
        >
          Try Again
        </button>
      </section>
    );
  }

  return (
    <section className="2xl:container mx-auto px-6 py-10 bg-[#FFF2DF]">
      <h2 className="text-4xl font-extrabold text-center mb-12 text-[#3E2522]"> Our Products</h2>
      <div className="flex justify-center flex-wrap gap-10">
        {
          products && products.map(product => {
            return (
              <div className="w-[320px] bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden transition-all duration-300 group">


                {/* image */}
                <div className="bg-[#D3A376]/20 h-48 flex items-center justify-center p-4">
                  <img className="h-36 object-contain transition-transform duration-300 group-hover:scale-105"src={product.images} alt="" />
                </div>


                {/* contant */}
                <div className="p-5 flex flex-col items-center">
                  <h3 className="text-lg font-semibold text-[#3E2522] mb-2 text-center">{product.title.slice(0, 30)}...</h3>
                  <span className="text-xl font-bold text-[#D3A376] mb-4">price: {product.price}$</span>
                  <Link to={`/product/${product.id}`} className="w-full text-center bg-gradient-to-r from-[#D3A376] to-[#ffE0B2] text-[#3E2522] rounded-xl py-2 font-semibold shadow-md hover:scale-105 transition transform">View</Link>
                </div>
              </div>
            )
          })
        }
      </div>
    </section>
  )
}