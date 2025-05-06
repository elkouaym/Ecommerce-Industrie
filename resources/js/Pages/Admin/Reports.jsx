import React from 'react';
import { Head, usePage } from '@inertiajs/react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import PDFReport from './PDFReport';  // Import the PDFReport component
import Chart from '@/Components/Chart'; // Assuming you have a Chart component
import AdminLayout from '@/Layouts/AdminLayout';

export default function Reports() {
    const {
        auth,
        totalSales,
        totalRevenue,
        monthlyRevenue,
        bestSellingProducts,
        topCustomers,
        recentOrders
    } = usePage().props;

    const reportData = {
        totalSales,
        totalRevenue,
        monthlyRevenue,
        bestSellingProducts,
        topCustomers,
        recentOrders,
    };

    // Prepare the data dynamically for Best-Selling Products (Doughnut chart)
    const bestProductLabels = bestSellingProducts.map(p => p.name);
    const bestProductData = bestSellingProducts.map(p => p.total_revenue);
    const productColors = ["#6366F1", "#EC4899", "#F59E0B", "#10B981", "#3B82F6"];

    // Prepare the data dynamically for Top Customers (Table & Doughnut chart)
    const topCustomerNames = topCustomers.map(c => c.name);
    const topCustomerData = topCustomers.map(c => c.total_spent);

    return (
        <AdminLayout auth={auth}>
             <Head title="Reports" />
            <div className="p-8 space-y-8">
                {/* Header Section with Export PDF Link */}
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">📊 Reports & Analytics</h1>
                    <PDFDownloadLink
                        document={<PDFReport reportData={reportData} />}
                        fileName="reports-dashboard.pdf"
                    >
                        {({ loading }) => (
                            <button
                                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
                            >
                                {loading ? 'Generating PDF...' : 'Download PDF'}
                            </button>
                        )}
                    </PDFDownloadLink>
                </div>

                {/* Sales Overview */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="bg-white shadow-md p-4 rounded-lg">
                        <h2 className="text-lg font-semibold">Total Sales</h2>
                        <p className="text-2xl">{totalSales}</p>
                    </div>
                    <div className="bg-white shadow-md p-4 rounded-lg">
                        <h2 className="text-lg font-semibold">Total Revenue</h2>
                        <p className="text-2xl">${Number(totalRevenue).toFixed(2)}</p>
                    </div>
                    {/* Monthly Revenue */}
                    <div className="bg-white shadow-md p-4 rounded-lg col-span-2 sm:col-span-1 md:col-span-2">
                        <h2 className="text-lg font-semibold">Monthly Revenue</h2>
                        <div className="space-y-4">
                            {monthlyRevenue.map((data, index) => (
                                <div key={index} className="flex justify-between">
                                    <span>{`Month ${data.month}`}</span>
                                    <span>${Number(data.total).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Doughnut Chart for Best-Selling Products */}
                <div className="bg-white p-6 overflow-hidden w-50 md:w-1/2 lg:w-1/3 mx-auto">
                    <h2 className="text-xl font-bold mb-4">🔥 Best-Selling Products</h2>
                    <Chart
                        type="doughnut"
                        data={{
                            labels: bestProductLabels,
                            datasets: [{
                                data: bestProductData,
                                backgroundColor: productColors.slice(0, bestProductLabels.length),
                            }]
                        }}
                    />
                </div>

                {/* Top Customers Table */}
                <div className="bg-white p-6 overflow-hidden">
                    <h2 className="text-xl font-bold mb-4">👑 Top Customers</h2>
                    <table className="min-w-full text-left table-auto">
                        <thead>
                            <tr>
                                <th className="py-2 px-4">Customer</th>
                                <th className="py-2 px-4">Total Spent</th>
                            </tr>
                        </thead>
                        <tbody>
                            {topCustomers.map((customer, index) => (
                                <tr key={index} className="border-b">
                                    <td className="py-2 px-4">{customer.name}</td>
                                    <td className="py-2 px-4">${Number(customer.total_spent).toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Doughnut Chart for Top Customers' Spending */}
                <div className="bg-white p-6 overflow-hidden w-50 md:w-1/2 lg:w-1/3 mx-auto">
                    <h2 className="text-xl font-bold mb-4">💰 Top Customers Spending</h2>
                    <Chart
                        type="pie"
                        data={{
                            labels: topCustomerNames,
                            datasets: [{
                                data: topCustomerData,
                                backgroundColor: productColors.slice(0, topCustomerNames.length),
                            }]
                        }}
                    />
                </div>

                {/* Recent Orders */}
                <div className="bg-white p-6 overflow-hidden">
                    <h2 className="text-xl font-bold mb-4">🛒 Recent Orders</h2>
                    <table className="min-w-full text-left table-auto">
                        <thead>
                            <tr>
                                <th className="py-2 px-4">Order ID</th>
                                <th className="py-2 px-4">Customer ID</th>
                                <th className="py-2 px-4">Total</th>
                                <th className="py-2 px-4">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentOrders.map((order, index) => (
                                <tr key={index} className="border-b">
                                    <td className="py-2 px-4">{order.id}</td>
                                    <td className="py-2 px-4">{order.user_id}</td>
                                    <td className="py-2 px-4">${Number(order.total_price).toFixed(2)}</td>
                                    <td className="py-2 px-4">{order.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
