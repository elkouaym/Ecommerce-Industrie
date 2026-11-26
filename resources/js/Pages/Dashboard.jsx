import { useDispatch, useSelector } from 'react-redux';
import { Head, Link } from '@inertiajs/react';
import { toast, ToastContainer } from 'react-toastify';
import { ShoppingCart,ArrowRight , Heart, Eye } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Home from '@/Components/Home';
import Features from '@/Components/Features';
import { addToCart } from '@/features/cart/cartSlice';
import { incrementCartCount } from '@/features/cart/cartCounterSlice';
import { addToWishlist, removeFromWishlist } from '@/features/wishlist/wishSlice';
import { incrementWishCount } from '@/features/wishlist/wishCounterSlice';
import { useState } from 'react';

import video1 from "../Assest/Bosch_Company_Overview.mp4";
import video2 from "../Assest/INGCO_Rotary_hammer_RH150028.mp4";
import Aos from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import BackToTopButton from '@/Components/BackToTopButton';
import ZedBot from '@/Components/ZedBot';
import Accordion from '@/Components/Accordion';


export default function Dashboard({ auth, topProducts, categories }) {
  useEffect(() => {
    Aos.init({
      duration: 2000,  
      once: true,    
    });
  }, []);

  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.rw.wishlist);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    dispatch(incrementCartCount()); 
    toast.success(`${product.name} added to cart successfully!`, {
      position: 'top-left',
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: 'light',
    });
  };
  const handleAddToWishlist = (product) => {
    dispatch(addToWishlist(product));
    dispatch(incrementWishCount()); 
    toast.success(`${product.name} added to wishlist!`, {
      position: 'top-right',
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: 'light',
    });
  };

  const styles = {
    productCard: {
      display: "flex",
      flexDirection: "column",
      height: "100%",
    },
    productImage: {
      width: "100%",
      height: "300px", 
      objectFit: "contain",
    },
    cardBody: {
      flexGrow: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    },
    btnCustom: {
      backgroundColor: "#6c63ff", 
      color: "white",
      transition: "all 0.3s ease-in-out",
    },
    btnCustomHover: {
      backgroundColor: "#5548c8",
      transform: "scale(1.05)",
    },
    btnHover: {
      transform: "scale(1.1)",
      transition: "transform 0.2s",
    },
    price :{
      fontSize: '1.3rem',
      color: '#2c3e50',
  }
  };
  
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortOrder, setSortOrder] = useState("newest")


const filteredProducts = topProducts
  .filter(product => {
    const categoryMatch = selectedCategory
      ? Array.isArray(product.categories) && product.categories.length > 0 && product.categories.some(cat => cat.id === selectedCategory)
      : true;

    const searchMatch = product.name && searchTerm
      ? product.name.toLowerCase().includes(searchTerm.toLowerCase())
      : true;

    const priceMatch = (minPrice ? product.price >= minPrice : true) && 
                       (maxPrice ? product.price <= maxPrice : true);

    return categoryMatch && searchMatch && priceMatch;
  })
  .sort((a, b) => {
    if (sortOrder === "newest") {
      return new Date(b.created_at) - new Date(a.created_at);
    } else if (sortOrder === "oldest") {
      return new Date(a.created_at) - new Date(b.created_at);
    }
    return 0; 
  });

  const renderStars = (rating) => {
    const totalStars = 5;
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = totalStars - fullStars - (hasHalfStar ? 1 : 0);

    let stars = [];
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={`full-${i}`} className="text-warning fs-3">★</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="text-warning fs-3">☆</span>);
    }
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="text-muted fs-3">★</span>);
    }
    return stars;
  };

  return (
    <AuthenticatedLayout user={auth.user}>
      <Head title="Home" />
      <Home />



      <div className="container my-4">
        <ToastContainer />
        <h1 className="text-center mb-4 fw-bold" data-aos="fade-down">Explore Our Products</h1>
        <div className="btn-group mb-5 w-100" role="group" data-aos="fade-up">
          <button 
            type="button" 
            className={`btn btn-outline-dark ${selectedCategory === null ? 'active' : ''}`} 
            onClick={() => setSelectedCategory(null)}
          >
            All Categories
          </button>
          {categories.map(category => (
            <button 
              key={category.id} 
              type="button" 
              className={`btn btn-outline-dark ${selectedCategory === category.id ? 'active' : ''}`} 
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="row g-4" >
          {filteredProducts.map((product) => (
            <div key={product.id} className="col-md-3" data-aos="zoom-out">
            <div className="card border-0 rounded-4 shadow-sm hover:scale-105 transition-all duration-200" style={styles.productCard}>
              <div className="position-relative">
              <div className="absolute top-4 left-4 z-10">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${product.in_stock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {product.in_stock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                <div className="overflow-hidden">
                  <img src={`/storage/${product.image}`} style={styles.productImage} alt={product.name} />
                </div>
              </div>
              <div className="card-body p-4" style={styles.cardBody}>
                <h5 className="card-title mb-3 fw-bold">{product.name}</h5>
                <div className="d-flex align-items-center justify-content-between">
                  <span className="fw-bold " style={styles.price}>{product.price} DH</span>
                  <span className="fw-bold">
                  {renderStars(product.average_rating)}
                    </span>
                </div>
              <div className="flex justify-between items-center mt-4">
                <button 
                  onClick={() => handleAddToCart(product)}
                  disabled={!product.in_stock}
                  className={`px-4 py-2 rounded-full flex items-center justify-center transition-all duration-200 ${
                    product.in_stock 
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                      : 'bg-gray-300 cursor-not-allowed text-gray-500'
                  }`}
                >
                  <ShoppingCart size={18} className="mr-2" />
                  <span>Add to Cart</span>
                </button>
                
                <div className="flex gap-2">
                  {wishlist.some((item) => item.id === product.id) ? (
                    <button className="p-2 rounded-full bg-gray-200 text-gray-500 cursor-not-allowed" disabled>
                      <Heart size={18} className="fill-red-500 text-red-500" />
                    </button>
                  ) : (
                    <button 
                      onClick={() => handleAddToWishlist(product)}
                      className="p-2 rounded-full bg-white hover:bg-red-50 border border-gray-200 hover:border-red-200 text-red-500 transition-colors duration-200"
                    >
                      <Heart size={22} />
                    </button>
                  )}
                  
                  <Link
                    href={route('products.show', product.id)}
                    className="p-2 rounded-full bg-white hover:bg-gray-50 border border-gray-200 hover:border-gray-300 text-gray-700 transition-colors duration-200"
                  >
                    <Eye size={22} />
                  </Link>
                </div>
              </div>
              </div>
            </div>
          </div>
          
          ))}
                    <Link
                    data-aos="zoom-in"
            href={route("productsliste")}
            className="btn btn-light text-dark p-3 mx-auto  d-flex justify-content-center gap-2 w-100"
          >
            Explore More Products
            <ArrowRight size={20} />
          </Link>



        </div>
        <div>
        <BackToTopButton />
        <ZedBot />
        </div>


        <Accordion/>

      </div>
      <div data-aos="zoom-in">
      {/* Témoignages fictifs retirés (pas de faux avis). Afficher ici de vrais avis clients issus de la table reviews. */}
      </div>

      {/* <Features /> */}
      </AuthenticatedLayout>
    );
}
