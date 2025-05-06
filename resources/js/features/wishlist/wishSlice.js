import { createSlice } from "@reduxjs/toolkit";

// Helper function to get wishlist from localStorage
const getWishlistFromLocalStorage = () => {
  const savedWishlist = localStorage.getItem('wishlist');
  return savedWishlist ? JSON.parse(savedWishlist) : [];
};

const initialState = {
  wishlist: getWishlistFromLocalStorage(), // Load wishlist from localStorage
};

const wishSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    addToWishlist: (state, action) => {
      const product = action.payload;
      // Check if the product is already in the wishlist
      if (!state.wishlist.find((item) => item.id === product.id)) {
        state.wishlist.push(product); // Mutating the state directly (Immer allows this)
        // Save updated wishlist to localStorage
        localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
      }
    },
    removeFromWishlist: (state, action) => {
      const product = action.payload;
      state.wishlist = state.wishlist.filter((item) => item.id !== product.id);
      // Save updated wishlist to localStorage
      localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
    },
    clearWishlist: (state) => {
      state.wishlist = []; // ✅ Clear the wishlist
      localStorage.removeItem("wishlist");
    }
  },
});

export const { addToWishlist, removeFromWishlist, clearWishlist } = wishSlice.actions;
export default wishSlice.reducer;

