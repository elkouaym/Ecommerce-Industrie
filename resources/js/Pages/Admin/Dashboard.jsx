import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import Card from '@/Components/Card';
import Chart from '@/Components/Chart';
import AdminLayout from '@/Layouts/AdminLayout';
import { DollarSign , Package, Users, ShoppingCart } from "lucide-react";
import { usePage } from '@inertiajs/react';
import ReactCalendar from '@/Components/ReactCalendar';

export default function Dashboard(props) {
        const { auth,ordersCount,productCount,customCount, recentOrders, totalRevenue, topCustomers } = usePage().props; 
        
    return (
        <>
        <AdminLayout auth={auth}>
        <Head title="Dashboard" />
        <h2 className="text-2xl m-3 font-bold text-gray-800 animate-fade-in">
            Welcome, <span className="text-blue-600">{auth.user.name}</span> 👋
        </h2>


        <div className="grid grid-cols-1 mb-5 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Products */}
      <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-700">Total Products</h3>
          <p className="text-3xl font-bold text-blue-900">{productCount}</p>
        </div>
        <Package className="w-12 h-12 text-blue-500" />
      </div>

      {/* Total Orders */}
      <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-700">Total Orders</h3>
          <p className="text-3xl font-bold text-red-900">{ordersCount}</p>
        </div>
        <ShoppingCart className="w-12 h-12 text-red-500" />
      </div>

      {/* Total Customers */}
      <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-700">Total Customers</h3>
          <p className="text-3xl font-bold text-yellow-900">{customCount}</p>
        </div>
        <Users className="w-12 h-12 text-yellow-500" />
      </div>

      {/* Traffic Analytics */}
      <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-700">Total Revenue</h3>
          <p className="text-3xl font-bold text-green-900">{Number(totalRevenue).toFixed(2)} </p>
        </div>
        <DollarSign className="w-12 h-12 text-green-500" />
      </div>
    </div>


<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  {/* Traffic Chart */}
  <div className="bg-white p-6 overflow-hidden shadow-sm sm:rounded-lg">
    <Chart type={"bar"} data={{
      labels: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      datasets: [{ label: "Traffic", data: [2112, 2343, 2545, 3423, 2365, 1985, 987] }]
    }} />
  </div>

  {/* Sales Chart */}
  <div className="bg-white p-6 overflow-hidden shadow-sm sm:rounded-lg">
    {/* <ReactCalendar /> */}
    <Chart type={"line"} data={{
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [{ label: "Sales", data: [500, 700, 800, 1200, 1500, 1700], borderColor: "#4F46E5" }]
    }} />
  </div>



  {/* Orders Chart */}
  <div className="bg-white p-6 overflow-hidden shadow-sm sm:rounded-lg">
    {/* <Chart type={"pie"} data={{
      labels: ["Completed", "Pending", "Canceled"],
      datasets: [{ data: [65, 20, 15], backgroundColor: ["#34D399", "#FBBF24", "#EF4444"] }]
    }} /> */}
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
  </div>

  {/* Revenue Chart */}
  <div className="bg-white  p-6 overflow-hidden shadow-sm sm:rounded-lg">
    {/* <Chart type={"doughnut"} data={{
      labels: ["Product A", "Product B", "Product C"],
      datasets: [{ data: [12000, 8500, 6000], backgroundColor: ["#6366F1", "#EC4899", "#F59E0B"] }]
    }} /> */}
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
</div>

    </AdminLayout>
    
        </>
    );
}
