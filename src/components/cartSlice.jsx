import { createSlice } from "@reduxjs/toolkit";
const initialCart = JSON.parse(localStorage.getItem('datacart')) || [];
const cartSlice = createSlice({
    name: 'cart',
    initialState:{
        items:initialCart,
    },
    reducers:{
        addToCart:(state,action) =>{
            state.items.push(action.payload);
            localStorage.setItem('datacart',JSON.stringify(state.items));
        },
        removeFromCart:(state,action) =>{
            state.items = state.items.filter(item => item.id !== action.payload);
            localStorage.setItem('datacart',JSON.stringify(state.items));
        },
        clearCart:(state) =>{
            state.items = [];
            localStorage.removeItem('datacart');
        },
    },
});
export const {addToCart,removeFromCart,clearCart} = cartSlice.actions;
export default cartSlice.reducer;