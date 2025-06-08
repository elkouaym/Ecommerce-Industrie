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
        router.get(route('checkout.show'))
    };

    return (
        <div className="container vh-100 mt-40">
            <ToastContainer />
            <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                <li className="breadcrumb-item"><a href="/">Home</a></li>
                <li className="breadcrumb-item active" aria-current="page">Cart</li>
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
                                        <td className="text-success fw-bold">{item.price} DH</td>
                                        <td className="d-flex align-items-center justify-content-center gap-3">
                                            <button onClick={() => handleQuantityChange(item, item.quantity - 1)} className="btn btn-outline-secondary">
                                                <Minus size={16} />
                                            </button>
                                            <span className="fw-bold">{item.quantity}</span>
                                            <button onClick={() => handleQuantityChange(item, item.quantity + 1)} className="btn btn-outline-secondary">
                                                <Plus size={16} />
                                            </button>
                                        </td>
                                        <td className="fw-bold text-primary">{(item.price * item.quantity).toFixed(2)} DH</td>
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
                                <span>{total.toFixed(2)} DH</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span>Shipping</span>
                                <span>10.00 DH</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span>Tax</span>
                                <span>20.00 DH</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between mb-4">
                                <strong>Total</strong>
                                <strong>{(total + 10 + 20).toFixed(2)} DH</strong>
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
