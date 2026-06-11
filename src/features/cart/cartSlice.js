import { createSlice } from "@reduxjs/toolkit"

const savedCart = JSON.parse(localStorage.getItem('cart')) || []

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: savedCart,
    },
    reducers: {
        addToCart: (state, action) => {
            const exist = state.items.find((item) => item.id == action.payload.id)
            if (exist) {
                exist.qty += 1
            } else {
                state.items.push({ ...action.payload, qty: 1 })
            }
            localStorage.setItem('cart', JSON.stringify(state.items))
        },
        removeFromCart: (state, action) => {
            state.items = state.items.filter(item => item.id != action.payload.id)
            localStorage.setItem('cart', JSON.stringify(state.items))
        },
        increase: (state, action) => {
            const item = state.items.find((item) => item.id == action.payload.id)
            item.qty += 1
            localStorage.setItem('cart', JSON.stringify(state.items))
        },
        decrease: (state, action) => {
            const item = state.items.find((item) => item.id == action.payload.id)
            if (item.qty > 1) item.qty -= 1
            localStorage.setItem('cart', JSON.stringify(state.items))
        }
    }
})

export const { addToCart, removeFromCart, increase, decrease } = cartSlice.actions
export default cartSlice.reducer