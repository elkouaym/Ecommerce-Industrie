import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import AdminLayout from "@/Layouts/AdminLayout";
import { Star, Filter, Trash2, Search } from "lucide-react";
import { Head } from "@inertiajs/react";

const AdminReviewsTable = ({ reviews, auth }) => {
  const [adminReviews, setAdminReviews] = useState(reviews);
  const [filteredReviews, setFilteredReviews] = useState(reviews);
  const [selectedProduct, setSelectedProduct] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  // Extract unique products from reviews
  const productList = Array.from(
    new Map(reviews.map((r) => [r.product.id, r.product])).values()
  );

  useEffect(() => {
    setAdminReviews(reviews);
    setFilteredReviews(reviews);
  }, [reviews]);

  // Handle deletion
  const handleDelete = (reviewId) => {
    if (confirm("Are you sure you want to delete this review?")) {
      axios
        .delete(route("admin.reviews.destroy", { review: reviewId }))
        .then(() => {
          toast.success("Review deleted successfully!");
          const updated = adminReviews.filter((r) => r.id !== reviewId);
          setAdminReviews(updated);
          setFilteredReviews(
            selectedProduct === "all"
              ? updated
              : updated.filter((r) => r.product.id === parseInt(selectedProduct))
          );
        })
        .catch(() => {
          toast.error("Failed to delete review");
        });
    }
  };

  // Filter by product
  const handleFilterChange = (e) => {
    const value = e.target.value;
    setSelectedProduct(value);
    applyFilters(value, searchTerm);
  };

  // Search functionality
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    applyFilters(selectedProduct, value);
  };

  // Apply all filters
  const applyFilters = (product, search) => {
    let results = adminReviews;
    
    // Product filter
    if (product !== "all") {
      results = results.filter((r) => r.product.id === parseInt(product));
    }
    
    // Search filter
    if (search.trim() !== "") {
      const searchLower = search.toLowerCase();
      results = results.filter(
        (r) =>
          r.product.name.toLowerCase().includes(searchLower) ||
          r.comment.toLowerCase().includes(searchLower)
      );
    }
    
    setFilteredReviews(results);
  };

  // Sorting functionality
  const requestSort = (key) => {
    let direction = 'ascending';
    
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    
    setSortConfig({ key, direction });
    
    const sortedReviews = [...filteredReviews].sort((a, b) => {
      if (key === 'product') {
        if (a.product.name < b.product.name) return direction === 'ascending' ? -1 : 1;
        if (a.product.name > b.product.name) return direction === 'ascending' ? 1 : -1;
        return 0;
      }
      
      if (key === 'rating') {
        return direction === 'ascending' 
          ? a.rating - b.rating 
          : b.rating - a.rating;
      }
      
      if (key === 'created_at') {
        return direction === 'ascending'
          ? new Date(a.created_at) - new Date(b.created_at)
          : new Date(b.created_at) - new Date(a.created_at);
      }
      
      return 0;
    });
    
    setFilteredReviews(sortedReviews);
  };

  // Generate rating stars
  const renderRatingStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={16}
          fill={i <= rating ? "#FFD700" : "none"}
          stroke={i <= rating ? "#FFD700" : "#D1D5DB"}
          className="inline-block"
        />
      );
    }
    return stars;
  };

  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <AdminLayout auth={auth}>
      <Head title="Admin Reviews" />
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="mx-auto p-6 bg-white rounded-xl shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Review Management</h1>
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
            {filteredReviews.length} Reviews
          </span>
        </div>

        {/* Filters & Search Bar */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
            <div className="relative w-full sm:w-64">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search size={18} className="text-gray-400" />
              </div>
              <input
                type="text"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5"
                placeholder="Search reviews..."
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>
            
            <button
              onClick={() => setIsFiltersVisible(!isFiltersVisible)}
              className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 px-4 rounded-lg transition duration-150"
            >
              <Filter size={18} />
              <span>Filters</span>
            </button>
          </div>
          
          {isFiltersVisible && (
            <div className="p-4 bg-gray-50 rounded-lg mb-4 border border-gray-200 animate-fade-in">
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex flex-col w-full sm:w-auto">
                  <label className="block mb-2 text-sm font-medium text-gray-700">Product</label>
                  <select
                    className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                    value={selectedProduct}
                    onChange={handleFilterChange}
                  >
                    <option value="all">All Products</option>
                    {productList.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Reviews Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('product')}
                  >
                    <div className="flex items-center gap-1">
                      Product
                      {sortConfig.key === 'product' && (
                        <span className="text-gray-400">
                          {sortConfig.direction === 'ascending' ? '↑' : '↓'}
                        </span>
                      )}
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Image
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('rating')}
                  >
                    <div className="flex items-center gap-1">
                      Rating
                      {sortConfig.key === 'rating' && (
                        <span className="text-gray-400">
                          {sortConfig.direction === 'ascending' ? '↑' : '↓'}
                        </span>
                      )}
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Comment
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('created_at')}
                  >
                    <div className="flex items-center gap-1">
                      Date
                      {sortConfig.key === 'created_at' && (
                        <span className="text-gray-400">
                          {sortConfig.direction === 'ascending' ? '↑' : '↓'}
                        </span>
                      )}
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredReviews.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center justify-center text-gray-500">
                        <Filter size={24} className="mb-2" />
                        <p className="text-lg font-medium">No reviews found</p>
                        <p className="text-sm">Try adjusting your filters or search terms</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredReviews.map((review) => (
                    <tr key={review.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{review.product.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <img
                          src={`/storage/${review.product.image}`}
                          alt={review.product.name}
                          className="w-16 h-16 object-cover rounded-md shadow-sm"
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {renderRatingStars(review.rating)}
                          <span className="ml-2 text-gray-600 text-sm">{review.rating}/5</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-700 max-w-md truncate">
                          {review.comment}
                        </p>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">
                          {formatDate(review.created_at)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleDelete(review.id)}
                          className="flex items-center px-3 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors"
                        >
                          <Trash2 size={16} className="mr-1" />
                          <span className="text-sm">Delete</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminReviewsTable;