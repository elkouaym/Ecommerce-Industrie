// import { createSlice } from "@reduxjs/toolkit";

// const cartCounterSlice = createSlice({
//     name: "cartCounter",
//     initialState: 0,
//     reducers: {
//         incrementCartCount: (state) => state + 1,
//         decrementCartCount: (state) => state - 1,
//     },
// });

// export const { incrementCartCount, decrementCartCount } = cartCounterSlice.actions;
// export default cartCounterSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";

const cartCounterSlice = createSlice({
  name: "cartCounter",
  initialState: JSON.parse(localStorage.getItem('cartCount')) || 0,
  reducers: {
    setCartCount: (state, action) => {
      const newState = action.payload;
      localStorage.setItem('cartCount', JSON.stringify(newState));  // Save to localStorage
      return newState;
    },
    incrementCartCount: (state, action) => {
      const qty = action.payload || 1;
      const newState = state + qty;
      localStorage.setItem('cartCount', JSON.stringify(newState));
      return newState;
    }
    
    // incrementCartCount: (state) => {
    //   const newState = state + 1;  
    //   localStorage.setItem('cartCount', JSON.stringify(newState));  // Save to localStorage
    //   return newState;
    // },
  },
});

export const { setCartCount, incrementCartCount } = cartCounterSlice.actions;
export default cartCounterSlice.reducer;
