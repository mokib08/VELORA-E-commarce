import { configureStore } from "@reduxjs/toolkit";
import createReducer from './cartSlice'
import wishlistReducer from './wishlistSlice'

export const store = configureStore({
    reducer: {cart: createReducer, wishlist: wishlistReducer},
});

store.subscribe(() => {
    const state = store.getState();
    try {
        localStorage.setItem('clothing-cart', JSON.stringify(state.cart.items))
        localStorage.setItem('clothing-wishlist', JSON.stringify(state.wishlist.items))
    } catch (error) {
        // The store remains useble when browser storage is unavailabe.
    }
})