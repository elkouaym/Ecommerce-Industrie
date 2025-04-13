// // import React, { useEffect } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// // import { addToCart, clearCart, removeFromCart, updateCartQuantity } from "../features/cart/cartSlice";
// // import { calculateTotal } from "@/features/cart/cartTotalSlice";
// // import { setCartCount } from "@/features/cart/cartCounterSlice";
// // import { ShoppingCart, Heart } from 'lucide-react'; 
// // import axios from "axios";

// // const CartComponent = ({ product }) => {
// //     const dispatch = useDispatch();
// //     const cart = useSelector((state) => state.rt);  // `cart` from the Redux store
// //     // const wish = useSelector((state) => state.rw.wishlist);  // `cart` from the Redux store
// //     // const wishConter = useSelector((state) => state.rc.wishlist);  // `cart` from the Redux store
// //     const total = useSelector((state) => state.ct); // `total` from the Redux store
// //     const cartCount = useSelector((state) => state.cc); // `cartCount` from Redux store

// //     // console.log(total , cartCount);
    

// //     useEffect(() => {
// //         // Calculate the total whenever the cart changes
// //         dispatch(calculateTotal(cart));
        
// //         // Update the cart count whenever the cart changes
// //         const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
// //         dispatch(setCartCount(totalItems));
// //     }, [cart, dispatch]);

// //     const handleQuantityChange = (item, newQuantity) => {
// //         if (newQuantity > 0) {
// //             dispatch(updateCartQuantity({ id: item.id, quantity: newQuantity }));
// //         }
// //     };


// //     const handleCheckout = async () => {
// //         // Get cart data from localStorage
// //         const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
      
// //         // Check if there are items in the cart
// //         if (cartItems.length === 0) {
// //           alert("Your cart is empty!");
// //           return;
// //         }
      
// //         try {
// //           // Send the cart data to the Laravel backend (API)
// //           const response = await axios.post('/checkout', {
// //             cartItems, // Pass the cart data to the backend
// //           });
      
// //           if (response.status === 200) {
// //             alert("Order placed successfully!");
// //             // Optionally clear the cart from localStorage or Redux
// //             localStorage.removeItem('cart');
// //           }
// //         } catch (error) {
// //           console.error("Error during checkout:", error);
// //           alert("Something went wrong during checkout.");
// //         }
// //       };


// //     return (
// //         <div>
// //             <div className="flex items-center space-x-2"> <ShoppingCart className="w-6 h-6" /> Cart ({cartCount})</div>
// //             {/* <div className="flex items-center space-x-2"> <Heart className="w-6 h-6" /> Wish liste ({wishConter}) : {wish} </div>  */}
// //             <ul>
// //                 {cart.map((item) => (
// //                     <li key={item.id}>
// //                         <img
// //                             src={`/storage/${item.image}`}
// //                             className="w-full h-10 w-10 object-cover rounded-t-lg"
// //                             alt={item.name}
// //                         />
// //                         {item.name} - ${item.price} x {item.quantity}
// //                         <input
// //                             type="number"
// //                             value={item.quantity}
// //                             min="1"
// //                             onChange={(e) => handleQuantityChange(item, parseInt(e.target.value))}
// //                         />
// //                         <button onClick={() => dispatch(removeFromCart(item))}>Remove</button>
// //                     </li>
// //                 ))}
// //             </ul>
// //         <h3 style={{ fontWeight: "normal", fontSize: "1.25rem", color: "#333" }}>
// //             Total: ${total}
// //         </h3>
// //         <button onClick={() => dispatch(clearCart())}>clear Cart</button>
// //         <button onClick={handleCheckout}>CHECKOUT</button>

// //         </div>
// //     );
// // };

// // export default CartComponent;



// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { addToCart, clearCart, removeFromCart, updateCartQuantity } from "../features/cart/cartSlice";
// import { calculateTotal } from "@/features/cart/cartTotalSlice";
// import { setCartCount } from "@/features/cart/cartCounterSlice";
// import { ShoppingCart, Heart } from 'lucide-react';
// import axios from "axios";
// import { Inertia } from "@inertiajs/inertia";

// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { Link } from "@inertiajs/react";


// const CartComponent = ({ product }) => {
//     const dispatch = useDispatch();
//     const cart = useSelector((state) => state.rt);  // `cart` from the Redux store
//     const total = useSelector((state) => state.ct); // `total` from the Redux store
//     const cartCount = useSelector((state) => state.cc); // `cartCount` from Redux store

//     useEffect(() => {
//         // Calculate the total whenever the cart changes
//         dispatch(calculateTotal(cart));
        
//         // Update the cart count whenever the cart changes
//         const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
//         dispatch(setCartCount(totalItems));
//     }, [cart, dispatch]);

//     const handleQuantityChange = (item, newQuantity) => {
//         if (newQuantity > 0) {
//             dispatch(updateCartQuantity({ id: item.id, quantity: newQuantity }));
//         }
//     };

//     const handleCheckout = async () => {
//         // Get cart data from localStorage
//         const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
      
//         // Check if there are items in the cart
//         if (cartItems.length === 0) {
//             // alert("Your cart is empty!");
//             toast.error("Your cart is empty!");
//           return;
//         }
      
//         try {
//           // Send the cart data to the Laravel backend (API)
//           const response = await axios.post('/checkout', {
//             cartItems, // Pass the cart data to the backend
//           });
      
//           if (response.status === 200) {
//             toast.success("Order placed successfully!");
//             // alert();
//             // Optionally clear the cart from localStorage or Redux
//             localStorage.removeItem('cart');
//             // Inertia.visit('/dashboard')
//             Inertia.visit(route("orders.index"));
//           }
//         } catch (error) {
//         //   console.error("Error during checkout:", error);
//         //   alert("Something went wrong during checkout.");
//         if (error.response && error.response.status === 400) {
//             toast.error(error.response.data.message || "Something went wrong during checkout.");
//           } else {
//             toast.error("An error occurred. Please try again later.");
//           }
//         }
//     };

//     return (
//         <div className=" mx-20 p-6 bg-white ">
//             <ToastContainer /> 
//             <div className="flex items-center justify-between mb-4">
//                 <div className="flex items-center space-x-2 text-lg font-semibold">
//                     <ShoppingCart className="w-6 h-6 text-blue-600" />
//                     <span>Cart ({cartCount})</span>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                     {/* Uncomment to display Wishlist */}
//                     {/* <Heart className="w-6 h-6 text-red-600" /> */}
//                     {/* <span>Wish list ({wishConter})</span> */}
//                 </div>
//             </div>

//             {/* Cart Items */}
//             <ul className="space-y-4">
//                 {cart.map((item) => (
//                     <li key={item.id} className="flex justify-between items-center p-4 bg-gray-100 rounded-lg shadow-sm">
//                         <div className="flex items-center space-x-4">
//                             <img
//                                 src={`/storage/${item.image}`}
//                                 className="w-20 h-20 object-cover rounded-lg"
//                                 alt={item.name}
//                             />
//                             <div>
//                                 <p className="text-lg font-medium">{item.name}</p>
//                                 <p className="text-sm text-gray-500">${item.price}</p>
//                             </div>
//                         </div>
//                         <div className="flex items-center space-x-2">
//                             <input
//                                 type="number"
//                                 value={item.quantity}
//                                 min="1"
//                                 onChange={(e) => handleQuantityChange(item, parseInt(e.target.value))}
//                                 className="w-16 text-center border rounded-md p-1"
//                             />
//                             <button
//                                 onClick={() => dispatch(removeFromCart(item))}
//                                 className="text-red-500 hover:text-red-700"
//                             >
//                                 Remove
//                             </button>
//                         </div>
//                     </li>
//                 ))}
//             </ul>

//             {/* Total Price */}
//             <div className="mt-4 flex justify-between items-center font-semibold text-xl">
//                 <span>Total:</span>
//                 <span>${total}</span>
//             </div>

//             {/* Cart Actions */}
//             <div className="flex justify-between items-center mt-4 space-x-4">
//                 <button
//                     onClick={() => dispatch(clearCart())}
//                     className="w-full py-2 px-4 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
//                 >
//                     Clear Cart
//                 </button>
//                 <button
//                     onClick={handleCheckout}
//                     className="w-full py-2 px-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
//                 >
//                     Checkout
//                 </button>
//             </div>
//             <div>       
//         <Link
//                 href={route("dashboard")} // Change this to the actual route for products
//                 className="mt-4 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//             >
//                 Continue Shopping
//             </Link>
//       </div>
//         </div>
//     );
// };

// export default CartComponent;

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, clearCart, removeFromCart, updateCartQuantity } from "../features/cart/cartSlice";
import { calculateTotal } from "@/features/cart/cartTotalSlice";
import { setCartCount } from "@/features/cart/cartCounterSlice";
import { ShoppingCart, Trash2, Plus, Minus } from "lucide-react";
import axios from "axios";
import { Inertia } from "@inertiajs/inertia";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, router } from "@inertiajs/react";
import "bootstrap/dist/css/bootstrap.min.css";

const CartComponent = () => {
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.rt);
    const total = useSelector((state) => state.ct);
    const cartCount = useSelector((state) => state.cc);

    useEffect(() => {
        dispatch(calculateTotal(cart));
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        dispatch(setCartCount(totalItems));
    }, [cart, dispatch]);

    const handleQuantityChange = (item, newQuantity) => {
        if (newQuantity > 0) {
            dispatch(updateCartQuantity({ id: item.id, quantity: newQuantity }));
        }
    };

    const handleCheckout = async () => {
        // const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
        // if (cartItems.length === 0) {
        //     toast.error("Your cart is empty!");
        //     return;
        // }

        // try {
        //     const response = await axios.post("/checkout", { cartItems });
        //     if (response.status === 200) {
        //         toast.success("Order placed successfully!");
        //         localStorage.removeItem("cart");
        //         // Inertia.visit(route("orders.index"));
        //         router.get(route('orders.index'));
        //     }
        // } catch (error) {
        //     toast.error(error.response?.data?.message || "Something went wrong during checkout.");
        // }

        router.get(route('checkout.show'))
    };

    return (
        <div className="container vh-100 mt-40">
            <ToastContainer />
            <nav aria-label="breadcrumb">
                <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="/">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">Cart</li>
                </ol>
            </nav>
            <h2 className="d-flex align-items-center gap-2 mb-4">
                <ShoppingCart size={24} className="text-primary" />
                Shopping Cart ({cart.length})
            </h2>
            <div className="row">
                <div className="col-lg-8">
                    <div className="table-responsive">
                        <table className="table table-bordered text-center align-middle">
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Total</th>
                                    <th>Remove</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cart.map((item) => (
                                    <tr key={item.id}>
                                        <td className="d-flex align-items-center gap-3">
                                            <img
                                                src={`/storage/${item.image}`}
                                                className="rounded border"
                                                style={{ width: "60px", height: "60px", objectFit: "cover" }}
                                                alt={item.name}
                                            />
                                            <span className="fw-semibold">{item.name}</span>
                                        </td>
                                        <td className="text-success fw-bold">${item.price}</td>
                                        <td className="d-flex align-items-center justify-content-center gap-3">
                                            <button onClick={() => handleQuantityChange(item, item.quantity - 1)} className="btn btn-outline-secondary">
                                                <Minus size={16} />
                                            </button>
                                            <span className="fw-bold">{item.quantity}</span>
                                            <button onClick={() => handleQuantityChange(item, item.quantity + 1)} className="btn btn-outline-secondary">
                                                <Plus size={16} />
                                            </button>
                                        </td>
                                        <td className="fw-bold text-primary">${(item.price * item.quantity).toFixed(2)}</td>
                                        <td>
                                            <button onClick={() => dispatch(removeFromCart(item))} className="btn btn-danger">
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="card cart-summary">
                        <div className="card-body">
                            <h5 className="card-title mb-4">Order Summary</h5>
                            <div className="d-flex justify-content-between mb-3">
                                <span>Subtotal</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span>Shipping</span>
                                <span>$10.00</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span>Tax</span>
                                <span>$20.00</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between mb-4">
                                <strong>Total</strong>
                                <strong>${(total + 10 + 20).toFixed(2)}</strong>
                            </div>
                            <button className="btn btn-primary w-100" onClick={handleCheckout}>Proceed to Checkout</button>
                        </div>
                    </div>
                    <div className="card mt-4">
                        <div className="card-body">
                            <h5 className="card-title mb-3">Apply Promo Code</h5>
                            <div className="input-group mb-3">
                                <input type="text" className="form-control" placeholder="Enter promo code" />
                                <button className="btn btn-outline-secondary" type="button">Apply</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="d-flex  mt-4">
                <button onClick={() => dispatch(clearCart())} className="btn btn-danger mx-3">
                    Clear Cart
                </button>
                {/* <div className="mt-4 text-cente "> */}
                    <Link href={"/"} className="btn btn-primary ">
                        Continue Shopping
                    </Link>
                {/* </div> */}
            </div>
        </div>
    );
};

export default CartComponent;
