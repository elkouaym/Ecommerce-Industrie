import { useState } from "react";
import { Inertia } from "@inertiajs/inertia";
import { Head, router, useForm } from "@inertiajs/react";
import { toast, ToastContainer } from "react-toastify";
import { useDispatch } from "react-redux";
import { clearCart } from "@/features/cart/cartSlice";
import Authenticated from "@/Layouts/AuthenticatedLayout";
import axios from "axios";
import { setCartCount } from "@/features/cart/cartCounterSlice";

const Checkout = ({auth}) => {
    const [cartItems, setCartItems] = useState(JSON.parse(localStorage.getItem("cart")) || []);
    const dispatch = useDispatch();
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        zip: "",
        cartItems:cartItems,
        terms: false,
    });

    const handleChange = (e) => {
        setData(e.target.name, e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (data.cartItems.length === 0) {
          toast.error('Your cart is empty!');
          return;
        }
    
        try {
          const response = await axios.post(route("checkout.process"), {
            ...data,
            cartItems: data.cartItems,
          });
    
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
            dispatch(setCartCount(0));
            router.get('/orders')
          } else {
            alert(response.data.message); 
          }
        } catch (error) {
         toast.error("Error placing order", error);
          toast.error("There was an error processing your order.");
        }
      };
    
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
        background: "#373B44",
        background: "-webkit-linear-gradient(to right, #4286f4, #373B44)",
        background: 'linear-gradient(to right, #4286f4, #373B44)', 

          color: "white",
          padding: "15px",
          borderRadius: "10px",
          backfaceVisibility: "hidden",
        },
        creditCardBack: {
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

      const [cardNumber, setCardNumber] = useState("");
      const [cardHolder, setCardHolder] = useState();
      const [expMonth, setExpMonth] = useState("");
      const [expYear, setExpYear] = useState("");
      const [cvv, setCvv] = useState("");
      const [cardType, setCardType] = useState("visa");

      const formatCardNumber = (value) => {
        // Remove all non-digit characters
        const cleaned = value.replace(/\D/g, "");
        // Limit to 16 digits
        const limited = cleaned.substring(0, 16);
        // Format with spaces every 4 digits
        const formatted = limited.replace(/(\d{4})(?=\d)/g, "$1 ");
        return formatted;
      };
    
      const handleCardNumberChange = (e) => {
        const formatted = formatCardNumber(e.target.value);
        setCardNumber(formatted);
        
        // Detect card type
        if (formatted.startsWith("4")) {
          setCardType("visa");
        } else if (formatted.startsWith("5")) {
          setCardType("mastercard");
        } else if (formatted.startsWith("3")) {
          setCardType("amex");
        } else if (formatted.startsWith("6")) {
          setCardType("discover");
        } else {
          setCardType("visa");
        }
      };

      const handleCvvFocus = () => {
        setIsFlipped(true);
      };
    
      const handleCvvBlur = () => {
        setIsFlipped(false);
      };

    return (
      <Authenticated user={auth.user}>
        <Head title="Checkout" />
        <div className="container mt-40 h-screen">
            <div className="row">
                  <ToastContainer />
                  <nav aria-label="breadcrumb">
                      <ol className="breadcrumb">
                      <li className="breadcrumb-item"><a href="/">Home</a></li>
                      <li className="breadcrumb-item"><a href="/cart">Cart</a></li>
                      <li className="breadcrumb-item active" aria-current="page">Checkout</li>
                      </ol>
                  </nav>
                <div className="col-md-7">
                    <h2 className="text-center fw-bold text-primary">Checkout</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                        <label className="block text-gray-700 text-sm font-bold mb-2">
                            Full Name
                          </label>
                            <input type="text" name="name" className="form-control" placeholder="Full Name" value={data.name} onChange={handleChange} />
                            {errors.name && <div className="text-danger">{errors.name}</div>}
                        </div>
                        <div className="mb-3">
                        <label className="block text-gray-700 text-sm font-bold mb-2">
                          Email
                        </label>
                            <input type="email" name="email" className="form-control" placeholder="Email" value={data.email} onChange={handleChange} />
                            {errors.email && <div className="text-danger">{errors.email}</div>}
                        </div>
                        <div className="mb-3">
                        <label className="block text-gray-700 text-sm font-bold mb-2">
                          Phone Number
                        </label>
                            <input type="text" name="phone" className="form-control" placeholder="Phone Number" value={data.phone} onChange={handleChange} />
                            {errors.phone && <div className="text-danger">{errors.phone}</div>}
                        </div>
                        <div className="mb-3">
                        <label className="block text-gray-700 text-sm font-bold mb-2">
              Adress
            </label>
                            <input type="text" name="address" className="form-control" placeholder="Address" value={data.address} onChange={handleChange} />
                            {errors.address && <div className="text-danger">{errors.address}</div>}
                        </div>
                        <div className="mb-3">
                        <label className="block text-gray-700 text-sm font-bold mb-2">
              City
            </label>
                            <input type="text" name="city" className="form-control" placeholder="City" value={data.city} onChange={handleChange} />
                            {errors.city && <div className="text-danger">{errors.city}</div>}
                        </div>
                        <div className="mb-3">
                        <label className="block text-gray-700 text-sm font-bold mb-2">
              Zip
            </label>
                            <input type="text" name="zip" className="form-control" placeholder="ZIP Code" value={data.zip} onChange={handleChange} />
                            {errors.zip && <div className="text-danger">{errors.zip}</div>}
                        </div>
                        <div className="flex mb-4">
            <div className="mb-4 w-1/2 pr-2">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Card Number
            </label>
            <input
              type="text"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring focus:ring-blue-300"
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChange={handleCardNumberChange}
              maxLength={19}
            />
          </div> 
            <div className="w-1/2 pr-2">
              <label className="block text-gray-700 text-sm font-bold mb-2">
                Expiration Date
              </label>
              <div className="flex">
                <select
                  className="shadow appearance-none border rounded w-1/2 mr-2 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring focus:ring-blue-300"
                  value={expMonth}
                  onChange={(e) => setExpMonth(e.target.value)}
                >
                  <option value="" disabled>Month</option>
                  {Array.from({ length: 12 }, (_, i) => {
                    const month = (i + 1).toString().padStart(2, '0');
                    return (
                      <option key={month} value={month}>
                        {month}
                      </option>
                    );
                  })}
                </select>
                <select
                  className="shadow appearance-none border rounded w-1/2 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring focus:ring-blue-300"
                  value={expYear}
                  onChange={(e) => setExpYear(e.target.value)}
                >
                  <option value="" disabled>Year</option>
                  {Array.from({ length: 10 }, (_, i) => {
                    const year = (new Date().getFullYear() + i).toString().slice(-2);
                    return (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>
            
            <div className="w-1/2 pl-2">
              <label className="block text-gray-700 text-sm font-bold mb-2">
                CVV
              </label>
              <input
                type="text"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring focus:ring-blue-300"
                placeholder="123"
                maxLength={4}
                value={cvv}
                onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                onFocus={handleCvvFocus}
                onBlur={handleCvvBlur}
              />
            </div>
          </div>
                        <p className="small text-dark mt-3 mb-2">
                          Prix en DH toutes taxes comprises. Aucun frais supplémentaire n'est ajouté au total affiché.
                          Les informations de carte saisies ci-dessus ne sont ni transmises ni enregistrées.
                        </p>
                        <label htmlFor="checkout-terms" className="d-flex gap-2 align-items-start small text-dark mb-3">
                          <input
                            id="checkout-terms"
                            type="checkbox"
                            checked={data.terms}
                            onChange={(e) => setData("terms", e.target.checked)}
                            required
                          />
                          <span>
                            J'accepte les <a href="/legal/terms" target="_blank">conditions générales de vente</a>,
                            la <a href="/legal/refund" target="_blank">politique de retour</a> et la{" "}
                            <a href="/legal/privacy" target="_blank">politique de confidentialité</a>.
                          </span>
                        </label>
                        <button type="submit" className="btn btn-primary w-100" disabled={processing || !data.terms}>Place Order</button>
                    </form>
                </div>

                <div className="col-md-5">
                <div className="container">
                    <div style={styles.container} onClick={handleFlip}>
                            <div style={{ 
                                ...styles.creditCard, 
                                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)" 
                            }}>
                                <div style={{ ...styles.creditCardFront, display: isFlipped ? "none" : "block" }}>
                                <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <img src="data:image/png;base64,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" alt="Chip" width="50"/>
                                    <div style={styles.hologram}></div>
                                </div>
                                <div style={styles.cardNumber}> {cardNumber || "•••• •••• •••• ••••"}</div>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end" }}>
                                    <div>
                                    <div style={styles.cardHolder} className="fw-bold fs-6">  {data.name.toUpperCase() || "YOUR NAME"}</div>
                                    <div style={styles.cardExpires}>Valid Thru:  {expMonth || "MM"}/{expYear || "YY"}</div>
                                    </div>
                                    <div className="flex justify-between items-start">
              {cardType === "visa" && (
                <img src="https://img.icons8.com/color/48/000000/visa.png" alt="Visa" width="60" />
              )}
              {cardType === "mastercard" && (
                <svg className="w-24 h-20" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M32 24C32 29.5228 27.5228 34 22 34C16.4772 34 12 29.5228 12 24C12 18.4772 16.4772 14 22 14C27.5228 14 32 18.4772 32 24Z" fill="#EA001B"/>
                  <path d="M36 24C36 29.5228 31.5228 34 26 34C20.4772 34 16 29.5228 16 24C16 18.4772 20.4772 14 26 14C31.5228 14 36 18.4772 36 24Z" fill="#F79E1B" fillOpacity="0.8"/>
                  <path d="M26 30C28.7614 30 31 27.7614 31 25C31 22.2386 28.7614 20 26 20C23.2386 20 21 22.2386 21 25C21 27.7614 23.2386 30 26 30Z" fill="#FF5F00"/>
                </svg>
              )}
              {cardType === "amex" && (
                <svg className="w-24 h-20" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="4" y="12" width="40" height="24" rx="2" fill="#1F72CD"/>
                  <path d="M22 20H26V28H22V20Z" fill="white"/>
                  <path d="M14 20H18V22H14V20Z" fill="white"/>
                  <path d="M14 24H18V26H14V24Z" fill="white"/>
                  <path d="M14 26H18V28H14V26Z" fill="white"/>
                  <path d="M30 20H34V22H30V20Z" fill="white"/>
                  <path d="M30 24H34V26H30V24Z" fill="white"/>
                  <path d="M30 26H34V28H30V26Z" fill="white"/>
                </svg>
              )}
              {cardType === "discover" && (
                <svg className="w-24 h-20" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="4" y="12" width="40" height="24" rx="2" fill="#FF6600"/>
                  <path d="M28 24C28 27.3137 25.3137 30 22 30C18.6863 30 16 27.3137 16 24C16 20.6863 18.6863 18 22 18C25.3137 18 28 20.6863 28 24Z" fill="white"/>
                  <path d="M34 18H38V30H34V18Z" fill="white"/>
                </svg>
              )}
            </div>
                                    {/* <img src="https://img.icons8.com/color/48/000000/visa.png" alt="Visa" width="60" /> */}
                                </div>
                                </div>

                                <div style={{ ...styles.creditCardBack, display: isFlipped ? "block" : "none" }}>
                                <div style={styles.magneticStrip}></div>
                                <div style={styles.cvv}>
                                    <span>CVV</span> : {cvv || "123"}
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
                                        <span className="text-primary fw-bold">{item.price * item.quantity} DH</span>
                                    </li>
                                    
                                ))
                            ) : (
                                <li className="list-group-item text-danger">Your cart is empty</li>
                            )}
                        </ul>

                        Total Price
                        <h5>
                          Total: {cartItems.reduce((total, item) => total  + item.price * item.quantity, 0).toFixed(2)} DH
                        </h5>

                    </div>
                </div>
            </div>
        </div>
        </Authenticated>
    );
};

export default Checkout;
