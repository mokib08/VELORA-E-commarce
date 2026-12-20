import { createSlice } from "@reduxjs/toolkit";

const readWishlist = () => {
    try {return JSON.parse(localStorage.getItem('clothing-wishlist') || '[]');} 
    catch { return [] }
};

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState: { items: readWishlist()},
    reducers: {
        togglewishlist(state, action){
            const exists = state.items.some((item) => item.id === action.payload.id);
            state.items = exists ? state.items.filter((item) => item.id !== action.payload.id) : [...state.items, action.payload];
        },

        removeWishlistItem(state, action){
            state.items = state.items.filter((item) => item.id !== action.payload);
        },
        clearWishlist(state){
            state.items = []
        },
    },
});
export const {togglewishlist, removeWishlistItem, clearWishlist} = wishlistSlice.actions;
export default wishlistSlice.reducer