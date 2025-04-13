import { configureStore } from "@reduxjs/toolkit";
import ReduxWish from "../features/wishlist/wishSlice";
import ReduxWishCounter from "../features/wishlist/wishCounterSlice";
import ReduxCartCounter from "../features/cart/cartCounterSlice";
import ReduxCart from "../features/cart/cartSlice";
import CartTotalPrice from "../features/cart/cartTotalSlice";

const store = configureStore({
    reducer: {
        rw: ReduxWish,
        rc: ReduxWishCounter,
        cc: ReduxCartCounter,
        rt: ReduxCart,
        ct: CartTotalPrice,
    },
});

export default store;
