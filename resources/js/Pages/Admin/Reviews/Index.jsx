import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import AdminLayout from "@/Layouts/AdminLayout";

const AdminReviewsTable = ({ reviews, auth }) => {
  const [adminReviews, setAdminReviews] = useState(reviews);
  const [filteredReviews, setFilteredReviews] = useState(reviews);
  const [selectedProduct, setSelectedProduct] = useState("all");

  // Extraire les produits uniques depuis les reviews
  const productList = Array.from(
    new Map(reviews.map((r) => [r.product.id, r.product])).values()
  );

  useEffect(() => {
    setAdminReviews(reviews);
    setFilteredReviews(reviews);
  }, [reviews]);

  // 🎯 Gérer la suppression
  const handleDelete = (reviewId) => {
    if (confirm("Are you sure you want to delete this review?")) {
      axios
        .delete(route("admin.reviews.destroy", { review: reviewId }))
        .then(() => {
          toast.success("Review deleted successfully!");
          const updated = adminReviews.filter((r) => r.id !== reviewId);
          setAdminReviews(updated);
          setFilteredReviews(selectedProduct === "all"
            ? updated
            : updated.filter((r) => r.product.id === parseInt(selectedProduct)));
        })
        .catch(() => {
          toast.error("Failed to delete review");
        });
    }
  };

  // 🎯 Filtrage par produit
  const handleFilterChange = (e) => {
    const value = e.target.value;
    setSelectedProduct(value);

    if (value === "all") {
      setFilteredReviews(adminReviews);
    } else {
      setFilteredReviews(adminReviews.filter((r) => r.product.id === parseInt(value)));
    }
  };

  return (
    <AdminLayout auth={auth}>
      <ToastContainer />
      <div className="mx-auto p-6 rounded-xl">
        <h1 className="text-3xl font-semibold text-center text-gray-800 mb-6">
          Admin - All Reviews
        </h1>

        <div className="mb-4 flex justify-end align-items-center">
          <label className="me-2 font-semibold">Filter by Product:</label>
          <select
            className="border border-gray-300 rounded p-2"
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

        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse bg-white rounded-lg shadow-md">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="px-6 py-3 text-left">Product</th>
                <th className="px-6 py-3 text-left">Image</th>
                <th className="px-6 py-3 text-left">Rating</th>
                <th className="px-6 py-3 text-left">Comment</th>
                <th className="px-6 py-3 text-left">Created At</th>
                <th className="px-6 py-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredReviews.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-gray-500">
                    No reviews available.
                  </td>
                </tr>
              ) : (
                filteredReviews.map((review) => (
                  <tr key={review.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4">{review.product.name}</td>
                    <td className="px-6 py-4">
                      <img
                        src={`/storage/${review.product.image}`}
                        alt={review.product.name}
                        className="w-18 h-18 object-cover rounded-lg"
                      />
                    </td>
                    <td className="px-6 py-4">⭐ {review.rating} / 5</td>
                    <td className="px-6 py-4 text-gray-700">{review.comment}</td>
                    <td className="px-6 py-4 text-gray-500">
                      {new Date(review.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDelete(review.id)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminReviewsTable;
