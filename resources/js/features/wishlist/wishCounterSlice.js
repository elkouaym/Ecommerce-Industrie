import { createSlice } from "@reduxjs/toolkit";

const wishCounterSlice = createSlice({
    name: "wishCounter",
    initialState: JSON.parse(localStorage.getItem('wishCount')) || 0,
    reducers: {
    incrementWishCount: (state) => {
        const newState = state + 1;
        localStorage.setItem('wishCount', JSON.stringify(newState)); 
        return newState;
    },
    decrementWishCount: (state) => {
        // const newState = state - 1;
        const newState = state > 0 ? state - 1 : 0;
        localStorage.setItem('wishCount', JSON.stringify(newState));
        return newState;
    },
    resetWishCount: () => {
        localStorage.setItem("wishCount", JSON.stringify(0));
        return 0;
      },
  },
});

export const { incrementWishCount, decrementWishCount, resetWishCount } = wishCounterSlice.actions;
export default wishCounterSlice.reducer;
