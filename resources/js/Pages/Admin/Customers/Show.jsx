import React from "react";
import { router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";

const handleBack = () => {
  router.visit(route("admin.customers.index"));
};

const Show = ({ customer, orders, auth }) => {
  return (
    <AdminLayout auth={auth}>
      <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold mb-6">Customer Details</h1>

        {/* Customer Info Section */}
        <div className="bg-white shadow-md rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
          <div className="mb-2">
            <strong>Name:</strong> {customer.name}
          </div>
          <div className="mb-2">
            <strong>Email:</strong> {customer.email}
          </div>
          <div className="mb-2">
            <strong>Joined:</strong> {new Date(customer.created_at).toLocaleDateString()}
          </div>
        </div>

        {/* Order History Section */}
        <div className="bg-white shadow-md rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Order History</h2>
          {orders.length > 0 ? (
            <table className="min-w-full table-auto">
              <thead>
                <tr className="text-left bg-gray-100">
                  <th className="px-4 py-2">Order ID</th>
                  <th className="px-4 py-2">Date</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b">
                    <td className="px-4 py-2">{order.id}</td>
                    <td className="px-4 py-2">{new Date(order.created_at).toLocaleDateString()}</td>
                    <td className="px-4 py-2">{order.status}</td>
                    <td className="px-4 py-2">${order.total_price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No orders found for this customer.</p>
          )}
        </div>

        {/* Back Button */}
        <div className="mt-6">
          <button
            onClick={handleBack}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Back to Customers
          </button>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Show;
