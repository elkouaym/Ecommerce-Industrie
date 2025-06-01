import { incrementCartCount } from '@/features/cart/cartCounterSlice';
import { addToCart } from '@/features/cart/cartSlice';
import { incrementWishCount } from '@/features/wishlist/wishCounterSlice';
import { addToWishlist } from '@/features/wishlist/wishSlice';
import Authenticated from '@/Layouts/AuthenticatedLayout'
import { Head, Link } from '@inertiajs/react';
import { Eye, Heart, ShoppingCart } from 'lucide-react';
import React from 'react'
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast, ToastContainer } from 'react-toastify'

export default function ProductsListe({user,auth,products,categories}) {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.rw.wishlist);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortOrder, setSortOrder] = useState("newest")
  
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
        objectFit: 'contain',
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
    
  
  
  const filteredProducts = products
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


<Authenticated user={auth.user}>
  <Head title='Products'/>
  <div className="container my-4 mt-5">
    <h1 className="text-center text-primary mb-4 mt-36 fw-bold ">Explore Our Products</h1>
    
    <div className="row">
      <aside className="col-md-3 z-0">
        <div className="sticky-top  pt-3"  style={{ top: '170px', }}>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/">Home</a></li>
          <li className="breadcrumb-item active" aria-current="page">Products</li>
        </ol>
      </nav>
          <h4 className="mb-3 fw-bold fs-2">Filters</h4>

          <div className="mb-3">
            <label className="form-label">Search</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label">Price Range</label>
            <div className="row g-2">
              <div className="col-6">
                <input 
                  type="number" 
                  className="form-control" 
                  placeholder="Min Price"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
              </div>
              <div className="col-6">
                <input 
                  type="number" 
                  className="form-control" 
                  placeholder="Max Price"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>
            </div>
          </div>
          
          <div className="mb-3">
            <label className="form-label">Categories</label>
            <div className="d-grid gap-2">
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
          </div>
          <button 
                className="btn btn-secondary w-100 mt-2"
                onClick={() => {
                  setSelectedCategory(null);
                  setSearchTerm("");
                  setMinPrice("");
                  setMaxPrice("");
                  setSortOrder("newest");
                }}
              >
                Clear Filters
          </button>
          


        </div>

      </aside>
      
      <div className="col-md-9">
                  <div className="mb-3 w-25 ">
                        <label htmlFor="sortSelect" className="form-label">Sort by:</label>
                        <select
                          id="sortSelect"
                          className="form-select"
                          value={sortOrder || ""}
                          onChange={(e) => setSortOrder(e.target.value)}
                        >
                          <option value="">Select Sorting</option>
                          <option value="newest">Newest</option>
                          <option value="oldest">Oldest</option>
                        </select>
                  </div>

        <div className="row g-4">
          <ToastContainer />
          {filteredProducts.map((product) => (
            <div key={product.id} className="col-lg-4 col-md-6">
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
                  <h5 className="card-title mb-3 fw-bold"> {product.name}</h5>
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
                            <Heart size={18} />
                          </button>
                        )}
                        
                        <Link
                          href={route('products.show', product.id)}
                          className="p-2 rounded-full bg-white hover:bg-gray-50 border border-gray-200 hover:border-gray-300 text-gray-700 transition-colors duration-200"
                        >
                          <Eye size={18} />
                        </Link>
                      </div>
                    </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </div>
  </div>
</Authenticated>
  )
}
