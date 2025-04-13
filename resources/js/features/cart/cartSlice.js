import { createSlice } from "@reduxjs/toolkit";


// Function to load cart from localStorage
const loadCartFromLocalStorage = () => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
};

const cartSlice = createSlice({
    name: "cart",
    initialState:  loadCartFromLocalStorage(),
    reducers: {
        addToCart: (state, action) => {
            const quantity = action.payload.quantity || 1;
            const item = state.find(product => product.id === action.payload.id);
            if (item) {
                item.quantity += quantity;
            } else {
                state.push({ ...action.payload, quantity }); 
            }
            localStorage.setItem('cart', JSON.stringify(state)); 
        },
        removeFromCart: (state, action) => {
            const updatedCart = state.filter(item => item.id !== action.payload.id);
            localStorage.setItem('cart', JSON.stringify(updatedCart)); 
            return updatedCart;
        },
        updateCartQuantity: (state, action) => {
            const item = state.find(product => product.id === action.payload.id);
            if (item) {
                item.quantity = action.payload.quantity;
            }
            localStorage.setItem('cart', JSON.stringify(state)); 
        },
        clearCart: () => {
            console.log("executed");
            
            localStorage.removeItem('cart');
            return [];
          },
    },
});

export const { addToCart, removeFromCart, updateCartQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
