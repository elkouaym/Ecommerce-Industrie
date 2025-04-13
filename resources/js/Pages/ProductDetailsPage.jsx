import React, { useState, useEffect } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { useDispatch } from "react-redux";
import { addToCart } from '@/features/cart/cartSlice';
import Authenticated from "@/Layouts/AuthenticatedLayout";
import { incrementCartCount } from "@/features/cart/cartCounterSlice";

const ProductDetails = ({ product, reviews, avgRating,in_stock,auth }) => {
    const [quantity,setQuantity] = useState(1);
    const [productReviews, setProductReviews] = useState(reviews);
    const { data, setData, post, put, reset } = useForm({
        rating: 5,
        comment: "",
    });

    useEffect(() => {
        setProductReviews(reviews);
    }, [reviews]);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("reviews.store", product.id), {
            onSuccess: () => {
                toast.success("Review added successfully!");
                reset();
            },
            onError: () => toast.error("Failed to add review."),
        });
    };

    const handleDelete = (reviewId) => {
        if (confirm("Are you sure you want to delete this review?")) {
            axios.delete(route("reviews.destroy", reviewId))
                .then(() => {
                    toast.success("Review deleted successfully!");
                    setProductReviews(productReviews.filter((r) => r.id !== reviewId));
                })
                .catch(() => toast.error("Failed to delete review"));
        }
    };

    const dispatch = useDispatch();


    const handleAddToCart = () => {
      dispatch(addToCart({ ...product, quantity: parseInt(quantity) })); 
      dispatch(incrementCartCount(parseInt(quantity))); 
      toast.success(`${product.name} added to cart successfully!`, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
    });
    setQuantity(1)
  };
//   const calculateAvgRating = (reviews) => {
//     if (reviews.length === 0) return 0;
//     const totalRating = reviews.reduce((acc, review) => acc + review.rating, 0);
//     return (totalRating / reviews.length).toFixed(2);  
// };
// const averageRating = avgRating || calculateAvgRating(reviews);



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
        <div className="container-fluid w-75 mt-36">
            <Head title={product.name} />
            <ToastContainer />

<div className="d-flex justify-content-between">
<Link
                    href={route("dashboard")}
                    className="btn btn-primary px-4"
                >
                    Back ⬅️
                </Link>
            <nav aria-label="breadcrumb">
                <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="/">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">Product</li>
                <li class="breadcrumb-item active" aria-current="page">{product.name}</li>
                </ol>
            </nav>
</div>

            {/* <div className="row  rounded overflow-hidden">
                <div className="col-md-6 p-0">
                    <img src={`/storage/${product.image}`} alt={product.name} className="img-fluid w-100 h-100 object-fit-cover" />
                </div>

                <div className="col-md-6 p-4 bg-light d-flex flex-column justify-content-center">
                    <h1 className="fw-bold">{product.name}</h1>
                    <span className="badge rounded w-25  fs-6">
                        {in_stock ? (
                            <span style={{ borderRadius:"10px",color: "white", background:"green",padding:'6px' }}>In Stock</span>
                        ) : (
                            <span style={{ borderRadius:"10px",color: "white", background:"red",padding:'6px' }}>Out of Stock</span>
                        )}
                    </span>
                    <hr />
                    <p className="fs-2 fw-bold text-danger">${product.price}</p>
                              <p className="fs-2 fw-bold">Average Rating: {renderStars(avgRating)}</p>
                    <p>{product.description}</p>
                    <hr />
                    <div className="d-flex">
                    <input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        className="form-control w-50 rounded me-4"
                        placeholder="Quantité"
                    />
                    <button className="btn btn-outline-danger"
                      onClick={handleAddToCart} disabled={!in_stock}
                    >Add To Cart</button>
                    </div>
                </div>
            </div> */}
            
            <div className="container my-5">
  <div className="row rounded overflow-hidden shadow-sm bg-white">
    {/* Colonne Image */}
    <div className="col-12 col-md-6 p-0">
      <img
        src={`/storage/${product.image}`}
        alt={product.name}
        className="img-fluid w-100 h-100 object-fit-cover"
        style={{ objectFit: "cover", height: "100%" }}
      />
    </div>
    {/* Colonne Détails */}
    <div className="col-12 col-md-6 p-4 d-flex flex-column justify-content-center bg-light">
      <h1 className="fw-bold mb-3">{product.name}</h1>
      <div className="mb-3">
        <span className="badge fs-6" style={{ borderRadius: "10px", padding: "6px", background: in_stock ? "green" : "red", color: "white" }}>
          {in_stock ? "In Stock" : "Out of Stock"}
        </span>
      </div>
      <hr />
      <p className="fs-2 fw-bold text-danger mb-2">${product.price}</p>
      <p className="fs-5 fw-bold mb-3">Average Rating: {renderStars(avgRating)}</p>
      <p className="mb-4">{product.description}</p>
      <hr />
      {/* Section Action : Quantité et Bouton Add To Cart */}
      <div className="d-flex flex-column flex-sm-row align-items-stretch gap-3">
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="form-control flex-grow-1 rounded"
          placeholder="Quantité"
        />
        <button
          className="btn btn-outline-danger flex-grow-0"
          onClick={handleAddToCart}
          disabled={!in_stock}
        >
          Add To Cart
        </button>
      </div>
    </div>
  </div>
</div>


            <hr />

            {/* Reviews Section */}
            <div className="mt-4">
                <h2 className="fw-bold">Reviews</h2>
                {productReviews.length === 0 ? (
                    <p className="text-muted">No reviews yet.</p>
                ) : (
                    productReviews.map((review) => (
                        <div key={review.id} className="border-bottom py-3">
                            <p className="fw-semibold mb-1"> 👤 {review.user.name}</p>
                            <p className="mb-1">⭐ {review.rating} / 5</p>
                            <p className="text-muted">{review.comment}</p>
                            {auth.user && auth.user.id === review.user_id && (
                                <button onClick={() => handleDelete(review.id)} className="btn btn-danger btn-sm">Delete</button>
                            )}
                        </div>
                    ))
                )}

                {/* Review Form */}
                {auth.user && (
                    <form onSubmit={handleSubmit} className="mt-3">
                        <label className="fw-bold">Your Rating:</label>
                        <select
                            value={data.rating}
                            onChange={(e) => setData("rating", e.target.value)}
                            className="form-select mb-2"
                        >
                            {[5, 4, 3, 2, 1].map((num) => (
                                <option key={num} value={num}>{num} Stars</option>
                            ))}
                        </select>

                        <label className="fw-bold">Your Review:</label>
                        <textarea
                            value={data.comment}
                            onChange={(e) => setData("comment", e.target.value)}
                            className="form-control mb-2"
                        ></textarea>

                        <button type="submit" className="btn btn-primary">Submit Review</button>
                    </form>
                )}
            </div>
        </div>
        </Authenticated>
    );
};

export default ProductDetails;
