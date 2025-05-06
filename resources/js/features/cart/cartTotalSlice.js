import { createSlice } from "@reduxjs/toolkit";

const cartTotalSlice = createSlice({
    name: "cartTotal",
    initialState: 0,
    reducers: {
        calculateTotal: (state, action) => {
            return action.payload.reduce((total, item) => total + item.price * item.quantity, 0);
        },
    },
});

export const { calculateTotal } = cartTotalSlice.actions;
export default cartTotalSlice.reducer;
