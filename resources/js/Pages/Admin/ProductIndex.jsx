import React from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { toast, ToastContainer } from 'react-toastify';

const ProductIndex = ({ products = [] }) => {
    const deleteProduct = (id) => {
        if (confirm('Are you sure you want to delete this product?')) {
            router.delete(route('admin.products.destroy', id));
            toast.error("Product Deleted Successfuly!");
        }
    };
          const {auth} = usePage().props;
    

    return (
        <AdminLayout auth={auth}>
                <ToastContainer />
        <div className="mx-auto p-6  shadow-md rounded-lg">
            <h1 className="text-center font-bold mb-4">Manage Products</h1>

            <Link
                href={route('admin.products.create')}
                className="bg-blue-600 text-white px-4 py-2 rounded inline-block mb-4"
            >
                 Create Product
            </Link>

            <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="border border-gray-300 p-2">ID</th>
                            <th className="border border-gray-300 p-2">Name</th>
                            <th className="border border-gray-300 p-2">Categories</th>
                            <th className="border border-gray-300 p-2">Image</th>
                            <th className="border border-gray-300 p-2">Price</th>
                            <th className="border border-gray-300 p-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length > 0 ? (
                            products.map((product) => (
                                <tr key={product.id} className="text-center">
                                    <td className="border border-gray-300 p-2">{product.id}</td>
                                    <td className="border border-gray-300 p-2">{product.name}</td>
                                    <td className="border border-gray-300 p-2">
                                {product.categories.map((category) => (
                                    <span key={category.id} className="block">
                                        {category.name}
                                    </span>
                                ))}
                                    </td>
                                    <td className="border border-gray-300 p-2">
                                          <img
                                              src={product.image ? `/storage/${product.image}` : '/default-image.jpg'}
                                              alt={product.name}
                                              className="w-16 h-16 object-cover mx-auto rounded"
                                          />
                                    </td>
                                    <td className="border border-gray-300 p-2">${product.price}</td>
                                    <td className="border border-gray-300 p-2 space-x-2">
                                        <Link
                                            href={route('admin.products.edit', product.id)}
                                            className="bg-yellow-500 text-white px-3 py-1 rounded"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => deleteProduct(product.id)}
                                            className="bg-red-600 text-white px-3 py-1 rounded"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="p-4 text-center text-gray-500">
                                    No products available.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
        </AdminLayout>
    );
};

export default ProductIndex;
