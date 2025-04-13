import { incrementCartCount } from '@/features/cart/cartCounterSlice';
import { addToCart } from '@/features/cart/cartSlice';
import { incrementWishCount } from '@/features/wishlist/wishCounterSlice';
import { addToWishlist } from '@/features/wishlist/wishSlice';
import Authenticated from '@/Layouts/AuthenticatedLayout'
import { Link } from '@inertiajs/react';
import { Eye, Heart } from 'lucide-react';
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
        objectFit: "cover",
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
  <div className="container my-4 mt-5">
    <h1 className="text-center text-primary mb-4 mt-36 fw-bold ">Explore Our Products</h1>
    
    <div className="row">
      {/* Filtration System in Aside */}
      <aside className="col-md-3 z-0">
      <nav aria-label="breadcrumb">
        <ol class="breadcrumb">
          <li class="breadcrumb-item"><a href="/">Home</a></li>
          <li class="breadcrumb-item active" aria-current="page">Products</li>
        </ol>
      </nav>
        <div className="fixed border-end pe-3 w-[312px]  pt-3">
        {/* <div className="sticky-top  pt-3"> */}
          <h4 className="mb-3 fw-bold fs-2">Filters</h4>

          {/* Search by name */}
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
          
          {/* Price range filters */}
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
          
          {/* Category Filter */}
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
      
      {/* Products Display */}
      <div className="col-md-9">
                  {/* Sort order */}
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
              <div className="card border-0 rounded-4 shadow-sm" style={styles.productCard}>
                <div className="position-relative">
                  <span className="badge bg-light ronded shadow fs-6">
                    {product.in_stock ? (
                      <span style={{ color: "green" }}>In Stock </span>
                    ) : (
                      <span style={{ color: "red" }}>Out of Stock </span>
                    )}
                  </span>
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
                  <div className="d-flex mt-2 justify-content-between align-items-center">
                    <button   
                      className="btn px-4 py-2 rounded-pill"
                      style={styles.btnCustom}
                      onMouseOver={(e) => e.currentTarget.style = styles.btnCustomHover}
                      onMouseOut={(e) => e.currentTarget.style = styles.btnCustom}
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.in_stock} 
                    >
                      Add to Cart
                    </button>
                    { wishlist.some((item) => item.id === product.id) ? (
                      <button className="btn btn-secondary" disabled>
                        <Heart size={22} className="me-2" />
                      </button>
                    ) : (
                      <button 
                        className="btn btn-outline-danger"
                        onMouseOver={(e) => e.currentTarget.style = styles.btnHover}
                        onMouseOut={(e) => e.currentTarget.style = {}}
                        onClick={() => handleAddToWishlist(product)}
                      >
                        <Heart size={22} className="me-2" />
                      </button>
                    )}
                    <Link
                      href={route('products.show', product.id)}
                      className="btn btn-outline-dark"
                      onMouseOver={(e) => e.currentTarget.style = styles.btnHover}
                      onMouseOut={(e) => e.currentTarget.style = {}}
                    >
                      <Eye size={22} className="me-2" />
                    </Link>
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
