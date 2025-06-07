import React, { useState, useEffect } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "@/features/cart/cartSlice";
import Authenticated from "@/Layouts/AuthenticatedLayout";
import { incrementCartCount } from "@/features/cart/cartCounterSlice";
import { Star, ChevronLeft, Trash2, ShoppingCart } from "lucide-react";

const ProductDetails = ({ product, reviews, avgRating, in_stock, auth }) => {
    const [quantity, setQuantity] = useState(1);
    const [productReviews, setProductReviews] = useState(reviews);
    const { data, setData, post, reset } = useForm({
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
            axios
                .delete(route("reviews.destroy", reviewId))
                .then(() => {
                    toast.success("Review deleted successfully!");
                    setProductReviews(
                        productReviews.filter((r) => r.id !== reviewId)
                    );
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
        setQuantity(1);
    };

    const renderStars = (rating) => {
        const stars = [];
        const totalStars = 5;

        for (let i = 1; i <= totalStars; i++) {
            if (i <= Math.floor(rating)) {
                // Full star
                stars.push(
                    <Star
                        key={i}
                        className="fill-yellow-400 text-yellow-400"
                        size={24}
                    />
                );
            } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
                // Half star (represented as a different colored star for simplicity)
                stars.push(
                    <Star
                        key={i}
                        className="fill-yellow-200 text-yellow-400"
                        size={24}
                    />
                );
            } else {
                // Empty star
                stars.push(
                    <Star key={i} className="text-gray-300" size={24} />
                );
            }
        }

        return <div className="flex">{stars}</div>;
    };

    return (
        <Authenticated user={auth.user}>
            <div className="max-w-7xl mt-12 mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
                <Head title={product.name} />
                <ToastContainer />

                {/* Navigation & Breadcrumbs */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
                    <Link
                        href={route("productsliste")}
                        className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors mb-4 sm:mb-0"
                    >
                        <ChevronLeft size={18} className="mr-2" />
                        Back
                    </Link>

                    <nav className="text-sm breadcrumbs">
                        <ol className="flex items-center space-x-2">
                            <li>
                                <Link
                                    href="/"
                                    className="text-indigo-600 hover:text-indigo-800"
                                >
                                    Home
                                </Link>
                            </li>
                            <li className="flex items-center">
                                <svg
                                    className="h-4 w-4 text-gray-400 mx-1"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                <Link
                                    href={route("productsliste")}
                                    className="text-indigo-600 hover:text-indigo-800"
                                >
                                    Products
                                </Link>
                            </li>
                            <li className="flex items-center">
                                <svg
                                    className="h-4 w-4 text-gray-400 mx-1"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                <span className="text-gray-600">
                                    {product.name}
                                </span>
                            </li>
                        </ol>
                    </nav>
                </div>

                {/* Product Details Card */}
                <div className="bg-white rounded-2xl overflow-hidden  mb-12">
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        {/* Product Image */}
                        <div className="h-96 md:h-auto overflow-hidden bg-gray-100">
                            <img
                                src={`/storage/${product.image}`}
                                alt={product.name}
                                className="w-full h-full "
                            />
                        </div>

                        {/* Product Info */}
                        <div className="p-8 flex flex-col justify-between bg-gray-50">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 mb-3">
                                    {product.name}
                                </h1>

                                <div className="mb-4">
                                    <span
                                        className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${
                                            in_stock
                                                ? "bg-green-100 text-green-800"
                                                : "bg-red-100 text-red-800"
                                        }`}
                                    >
                                        {in_stock ? "In Stock" : "Out of Stock"}
                                    </span>
                                </div>

                                <div className="h-px bg-gray-200 my-4"></div>

                                <div className="text-3xl font-bold text-indigo-600 mb-2">
                                    {product.price} DH
                                </div>

                                <div className="flex items-center mb-4">
                                    <span className="text-sm text-gray-700 mr-2">
                                        Average Rating:
                                    </span>
                                    {renderStars(avgRating)}
                                </div>

                                <p className="text-gray-600 mb-6">
                                    {product.description}
                                </p>
                            </div>

                            <div className="h-px bg-gray-200 my-4"></div>

                            {/* Add to Cart Section */}
                            <div className="flex flex-col sm:flex-row items-center gap-4">
                                <div className="w-full sm:w-1/3">
                                    <input
                                        type="number"
                                        min="1"
                                        value={quantity}
                                        onChange={(e) =>
                                            setQuantity(e.target.value)
                                        }
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                        placeholder="Quantity"
                                    />
                                </div>

                                <button
                                    className={`w-full sm:w-2/3 flex items-center justify-center px-6 py-3 rounded-lg text-white ${
                                        in_stock
                                            ? "bg-indigo-600 hover:bg-indigo-700"
                                            : "bg-gray-400 cursor-not-allowed"
                                    } transition-colors`}
                                    onClick={handleAddToCart}
                                    disabled={!in_stock}
                                >
                                    <ShoppingCart size={20} className="mr-2" />
                                    Add To Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Reviews Section */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                        Reviews
                    </h2>

                    {productReviews.length === 0 ? (
                        <p className="text-gray-500 italic">
                            No reviews yet. Be the first to review this product!
                            , 
                            <Link
                                href={route("login")}
                            >
                                LogIn
                            </Link>
                        </p>
                    ) : (
                        <div className="space-y-6">
                            {productReviews.map((review) => (
                                <div
                                    key={review.id}
                                    className="border-b border-gray-200 pb-6 last:border-0"
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <p className="font-medium text-gray-900">
                                                {review.user.name}
                                            </p>
                                            <div className="flex items-center">
                                                {Array.from({ length: 5 }).map(
                                                    (_, i) => (
                                                        <Star
                                                            key={i}
                                                            size={16}
                                                            className={`${
                                                                i <
                                                                review.rating
                                                                    ? "fill-yellow-400 text-yellow-400"
                                                                    : "text-gray-300"
                                                            }`}
                                                        />
                                                    )
                                                )}
                                                <span className="ml-2 text-sm text-gray-600">
                                                    {review.rating}/5
                                                </span>
                                            </div>
                                        </div>

                                        {auth.user &&
                                            auth.user.id === review.user_id && (
                                                <button
                                                    onClick={() =>
                                                        handleDelete(review.id)
                                                    }
                                                    className="flex items-center text-sm text-red-600 hover:text-red-800"
                                                >
                                                    <Trash2
                                                        size={16}
                                                        className="mr-1"
                                                    />
                                                    Delete
                                                </button>
                                            )}
                                    </div>
                                    <p className="text-gray-600">
                                        {review.comment}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Review Form */}
                    {auth.user && (
                        <div className="mt-8 pt-6 border-t border-gray-200">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                Write a Review
                            </h3>

                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Your Rating
                                    </label>
                                    <select
                                        value={data.rating}
                                        onChange={(e) =>
                                            setData("rating", e.target.value)
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                    >
                                        {[5, 4, 3, 2, 1].map((num) => (
                                            <option key={num} value={num}>
                                                {num} Stars
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Your Review
                                    </label>
                                    <textarea
                                        value={data.comment}
                                        onChange={(e) =>
                                            setData("comment", e.target.value)
                                        }
                                        rows="4"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                        placeholder="Share your thoughts about this product..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                                >
                                    Submit Review
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </Authenticated>
    );
};

export default ProductDetails;
