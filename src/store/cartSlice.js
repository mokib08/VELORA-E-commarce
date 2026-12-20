import { createSlice } from "@reduxjs/toolkit";

const readCart = () => {
    try { return JSON.parse(localStorage.getItem('clothing-cart') || '[]'); }
    catch { return [];}
}

const cartSlice = createSlice({
    name: 'cart',
    initialState: {items: readCart()},
    reducers: {
        addToCart(state, action){
            const {product, size = 'M', quantity = 1} = action.payload;
            const found = state.items.find((item) => item.id === product.id && item.size === size);
            if(found) found.quantity += quantity;
            else state.items.push({ ...product, size, quantity});
        },
        updateQuantity(state, action){
            const item = state.items.find((entry) => entry.id === action.payload.id && entry.size === action.payload.size)
            if(item) item.quantity = Math.max(1, action.payload.quantity);
        },
        removeFromCart(state, action){
            state.items = state.items.filter((item) => !(item.id === action.payload.id && item.size === action.payload.size))
        },
        clearCart(state){
            state.items = []
        },

    },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } = cartSlice.actions;

export default cartSlice.reducer;