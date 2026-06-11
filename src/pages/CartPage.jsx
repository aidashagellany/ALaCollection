import { useDispatch, useSelector } from "react-redux"
import { decrease, increase, removeFromCart } from "../features/cart/cartSlice"

export default function CartPage() {
  const dispatch = useDispatch()
  const products = useSelector(state => state.cart.items)

  const total = products
    .reduce((prev, curr) => prev + curr.price * curr.qty, 0)
    .toFixed(2)

  if (products.length === 0) {
    return (
      <div className="h-[60vh] flex flex-col justify-center items-center text-center">
        <h2 className="text-3xl font-bold text-[#3E2522] mb-2">
          Your cart is empty 🛒
        </h2>
        <p className="text-[#8C6E63]">
          Looks like you haven’t added anything yet.
        </p>
      </div>
    )
  }

  return (
    <section className="2xl:container mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold mb-8 text-[#3E2522]">
        🛍 Your Cart
      </h2>

      {/* Items */}
      <div className="space-y-5">
        {products.map(item => (
          <div
            key={item.id}
            className="bg-[#FFF2DF] rounded-2xl shadow-md hover:shadow-xl transition p-5 flex flex-col sm:flex-row justify-between gap-6"
          >
            {/* Left */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-[#ffE0B2] rounded-xl flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-12 h-12 object-contain"
                />
              </div>

              <div>
                <p className="font-semibold text-[#3E2522]">
                  {item.title}
                </p>

                <div className="flex items-center mt-2 gap-3">
                  <button
                    onClick={() => dispatch(decrease(item))}
                    className="w-8 h-8 rounded-full bg-[#D3A376] hover:bg-[#8C6E63] transition"
                  >
                    −
                  </button>

                  <span className="font-medium text-[#3E2522]">{item.qty}</span>

                  <button
                    onClick={() => dispatch(increase(item))}
                    className="w-8 h-8 rounded-full bg-[#D3A376] hover:bg-[#8C6E63] transition"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="flex flex-col items-end justify-between">
              <p className="text-lg font-bold text-[#D3A376]">
                ${item.price}
              </p>

              <button
                onClick={() => dispatch(removeFromCart(item))}
                className="text-sm text-[#8C6E63] hover:text-[#3E2522] transition"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="mt-10 flex justify-between items-center border-t pt-6 border-[#D3A376]">
        <p className="text-2xl font-semibold text-[#3E2522]">
          Total:
        </p>
        <p className="text-3xl font-bold text-[#D3A376]">
          ${total}
        </p>
      </div>
    </section>
  )
}