import { useState } from "react";
import { Inertia } from "@inertiajs/inertia";
import { router, useForm } from "@inertiajs/react";
import { toast, ToastContainer } from "react-toastify";
import { useDispatch } from "react-redux";
import { clearCart } from "@/features/cart/cartSlice";

const Checkout = () => {
    const [cartItems, setCartItems] = useState(JSON.parse(localStorage.getItem("cart")) || []);
    const dispatch = useDispatch();
    // Checkout Form State
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        zip: "",
        cartItems:cartItems,
    });

    // Handle Input Change
    const handleChange = (e) => {
        setData(e.target.name, e.target.value);
    };


    // Handle Form Submission
    // const handleSubmit = (e) => {
    //     e.preventDefault();
    
    //     if (cartItems.length === 0) {
    //         toast.error("Your cart is empty!");
    //         return;
    //     }
    
    //     console.log("Data being sent:", { ...data, cartItems });
    
    //     post(route("checkout.process"), {
    //         data: { ...data, cartItems }, // تأكد من أن البيانات تتضمن cartItems
    //         preserveScroll: true,
    //         onSuccess: (response) => {
    //             toast.success(response.message || "Order placed successfully!");
    //             localStorage.removeItem("cart");
    //             setCartItems([]);
    //             dispatch(clearCart());
    //             router.get(route('orders.index'));
    //         },
    //         onError: (errors) => {
    //             dispatch(clearCart());
    //             console.error("Checkout error:", errors);
    //             toast.error(errors.message || "Failed to place order from jsx");
    //         },
    //     });
    // };

    const handleSubmit = async (e) => {
      console.log("Checkout Data:", data);
      console.log("Route:", route("checkout.process"));

        e.preventDefault();
    
        // Ensure cartItems are added
        if (data.cartItems.length === 0) {
          toast.error('Your cart is empty!');
          return;
        }
    
        try {
          const response = await axios.post(route("checkout.process"), {
            ...data,
            cartItems: data.cartItems,
          });
    
          // Check if the response indicates success
          if (response.data.success) {
            toast.success(response.data.message)
            setData({
                name: "",
                email: "",
                phone: "",
                address: "",
                city: "",
                zip: "",
                cartItems:cartItems,
            });
            dispatch(clearCart());
            router.get('/orders')
            // Inertia.visit("/orders"); // Redirect to orders page with Inertia
          } else {
            alert(response.data.message); // Error alert
          }
        } catch (error) {
         toast.error("Error placing order", error);
          toast.error("There was an error processing your order.");
        }
      };
    

    // console.log(cartItems);
    // console.log("Cart Items from localStorage:", localStorage.getItem("cart"));

    const styles = {

        creditCard: {
          cursor: "pointer",
          width: "100%",
          height: "180px",
          borderRadius: "10px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
          transition: "transform 0.6s",
          transformStyle: "preserve-3d",
        },
        creditCardFront: {
        //   backgroundColor: "#2b2b2b",
        background: "#373B44",
        background: "-webkit-linear-gradient(to right, #4286f4, #373B44)",
        background: 'linear-gradient(to right, #4286f4, #373B44)', 

          color: "white",
          padding: "15px",
          borderRadius: "10px",
          backfaceVisibility: "hidden",
        },
        creditCardBack: {
        //   backgroundColor: "#1a1a1a",
        background: "#373B44", 
        background: "-webkit-linear-gradient(to left, #4286f4, #373B44)",  
        background: 'linear-gradient(to right, #4286f4, #373B44)', 
          color: "white",
          padding: "15px",
          borderRadius: "10px",
          transform: "rotateY(180deg)",
          backfaceVisibility: "hidden",
        },
        hologram: {
          width: "50px",
          height: "30px",
          backgroundColor: "silver",
          borderRadius: "5px",
        },
        cardNumber: {
          fontSize: "18px",
          marginTop: "10px",
        },
        cardHolder: {
          fontSize: "14px",
        },
        cardExpires: {
          fontSize: "14px",
        },
        magneticStrip: {
          width: "100%",
          height: "40px",
          backgroundColor: "black",
          marginBottom: "10px",
        },
        cvv: {
          textAlign: "right",
          fontSize: "16px",
          fontWeight: "bold",
        },
        cardDetails: {
          fontSize: "16px",
          marginTop: "10px",
        },
      };

      const [isFlipped, setIsFlipped] = useState(false);

      const handleFlip = () => {
        setIsFlipped(!isFlipped);
      };
      

    return (
        <div className="container mt-5">
            <div className="row">
                  <ToastContainer />
                  <nav aria-label="breadcrumb">
                      <ol class="breadcrumb">
                      <li class="breadcrumb-item"><a href="/">Home</a></li>
                      <li class="breadcrumb-item"><a href="/cart">Cart</a></li>
                      <li class="breadcrumb-item active" aria-current="page">Checkout</li>
                      </ol>
                  </nav>
                {/* Left Side: Checkout Form */}
                <div className="col-md-7">
                    <h2 className="text-center fw-bold text-primary">Checkout</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <input type="text" name="name" className="form-control" placeholder="Full Name" value={data.name} onChange={handleChange} />
                            {errors.name && <div className="text-danger">{errors.name}</div>}
                        </div>
                        <div className="mb-3">
                            <input type="email" name="email" className="form-control" placeholder="Email" value={data.email} onChange={handleChange} />
                            {errors.email && <div className="text-danger">{errors.email}</div>}
                        </div>
                        <div className="mb-3">
                            <input type="text" name="phone" className="form-control" placeholder="Phone Number" value={data.phone} onChange={handleChange} />
                            {errors.phone && <div className="text-danger">{errors.phone}</div>}
                        </div>
                        <div className="mb-3">
                            <input type="text" name="address" className="form-control" placeholder="Address" value={data.address} onChange={handleChange} />
                            {errors.address && <div className="text-danger">{errors.address}</div>}
                        </div>
                        <div className="mb-3">
                            <input type="text" name="city" className="form-control" placeholder="City" value={data.city} onChange={handleChange} />
                            {errors.city && <div className="text-danger">{errors.city}</div>}
                        </div>
                        <div className="mb-3">
                            <input type="text" name="zip" className="form-control" placeholder="ZIP Code" value={data.zip} onChange={handleChange} />
                            {errors.zip && <div className="text-danger">{errors.zip}</div>}
                        </div>
                        <button type="submit" className="btn btn-primary w-100" disabled={processing}>Place Order</button>
                    </form>
                </div>

                {/* Right Side: Cart Summary */}
                <div className="col-md-5">
                <div className="container">
                    <div style={styles.container} onClick={handleFlip}>
                            <div style={{ 
                                ...styles.creditCard, 
                                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)" 
                            }}>
                                {/* Front Side */}
                                <div style={{ ...styles.creditCardFront, display: isFlipped ? "none" : "block" }}>
                                <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <img src="data:image/png;base64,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" alt="Chip" width="50"/>
                                    <div style={styles.hologram}></div>
                                </div>
                                <div style={styles.cardNumber}>XXXX XXXX XXXX XXXX</div>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end" }}>
                                    <div>
                                    <div style={styles.cardHolder} className="fw-bold fs-6">Zouhair Eddoubaji</div>
                                    <div style={styles.cardExpires}>Valid Thru: 12/25</div>
                                    </div>
                                    <img src="https://img.icons8.com/color/48/000000/visa.png" alt="Visa" width="60" />
                                </div>
                                </div>

                                {/* Back Side */}
                                <div style={{ ...styles.creditCardBack, display: isFlipped ? "block" : "none" }}>
                                <div style={styles.magneticStrip}></div>
                                <div style={styles.cvv}>
                                    <span>CVV</span>123
                                </div>
                                <div style={styles.cardDetails}>
                                    This card is property of Our Bank. Misuse is a criminal offence. If found, please return to Our Bank or to the nearest bank. to the nearest bank.
                                </div>
                                </div>
                            </div>
                            </div>
                        </div>
                    <div className="card p-3 mt-4">
                        <h4>Cart Summary</h4>
                        <ul className="list-group mb-3">
                            {cartItems.length > 0 ? (
                                cartItems.map((item, index) => (
                                    <li key={index} className="list-group-item d-flex justify-content-between">
                                        <span>{item.name} <strong className="text-primary fw-bold"> x{item.quantity}</strong>  </span>
                                        <span className="text-primary fw-bold">${item.price * item.quantity}</span>
                                    </li>
                                    
                                ))
                            ) : (
                                <li className="list-group-item text-danger">Your cart is empty</li>
                            )}
                        </ul>

                        Total Price
                        <h5>Total: ${cartItems.reduce((total, item) => total + item.price, 0)}</h5>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
