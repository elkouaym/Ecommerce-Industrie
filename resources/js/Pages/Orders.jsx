import React from "react";
import { Head, Link } from "@inertiajs/react";
import Authenticated from "@/Layouts/AuthenticatedLayout";
import { Clock, Package, ShoppingBag } from "lucide-react";

const OrdersIndex = ({ orders, auth }) => {
  // Helper function to format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Status badge component
  const StatusBadge = ({ status }) => {
    const statusStyles = {
      pending: "bg-amber-100 text-amber-800",
      shipped: "bg-blue-100 text-blue-800",
      delivered: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
      default: "bg-gray-100 text-gray-800"
    };

    const style = statusStyles[status] || statusStyles.default;

    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${style}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <Authenticated user={auth.user}>
      <Head title="Your Orders" />
      <div className="max-w-7xl h-screen mx-auto  mt-24 px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="flex mb-8 text-sm text-gray-500">
          <Link href="/" className="hover:text-gray-900">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium">Orders</span>
        </nav>

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Your Orders</h1>
          <Link
            href={route("productsliste")}
            className="flex items-center px-4 py-2 no-underline bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-medium transition duration-150 ease-in-out"
          >
            <ShoppingBag className="w-5 h-5 mr-2" />
            Continue Shopping
          </Link>
        </div>

        {/* No orders state */}
        {orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Package className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">No orders yet</h3>
            <p className="text-gray-500 mb-6">When you place orders, they will appear here</p>
            <Link
              href={route("dashboard")}
              className="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-medium transition duration-150 ease-in-out"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm overflow-hidden">
                {/* Order header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="w-4 h-4 mr-2" />
                      <span>Placed on {formatDate(order.created_at)}</span>
                    </div>
                    <StatusBadge status={order.status} />
                  </div>
                  <div className="mt-4 flex justify-between items-end">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mt-1">
                        {parseFloat(order.total_price).toFixed(2)} DH
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Order items */}
                <div className="divide-y divide-gray-100">
                  {order.order_items?.map((item, idx) => (
                    <div key={idx} className="p-6 flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center mr-4">
                          <ShoppingBag className="w-6 h-6 text-gray-400" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">
                            {item.product?.name || "Unknown Product"}
                          </h4>
                          <p className="text-sm text-gray-500 mt-1">
                            Quantity: {item.quantity}
                          </p>
                        </div>
                      </div>
                      <p className="font-medium text-gray-900">
                        {parseFloat(item.price * item.quantity).toFixed(2)} DH
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Authenticated>
  );
};

export default OrdersIndex;