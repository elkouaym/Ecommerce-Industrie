// import { Head, Link } from '@inertiajs/react';
// import Chart from '@/Components/Chart';
// import AdminLayout from '@/Layouts/AdminLayout';
// import { DollarSign , Package, Users, ShoppingCart } from "lucide-react";
// import { usePage } from '@inertiajs/react';

// export default function Dashboard(props) {
//         const { auth,ordersCount,productCount,customCount, recentOrders, totalRevenue, topCustomers } = usePage().props; 
        
//     return (
//         <>
//         <AdminLayout auth={auth}>
//         <Head title="Dashboard" />
//         <h2 className="text-2xl m-3 font-bold text-gray-800 animate-fade-in">
//             Welcome, <span className="text-blue-600">{auth.user.name}</span> 👋
//         </h2>


//         <div className="grid grid-cols-1 mb-5 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//       {/* Total Products */}
//       <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
//         <div>
//           <h3 className="text-lg font-semibold text-gray-700">Total Products</h3>
//           <p className="text-3xl font-bold text-blue-900">{productCount}</p>
//         </div>
//         <Package className="w-12 h-12 text-blue-500" />
//       </div>

//       {/* Total Orders */}
//       <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
//         <div>
//           <h3 className="text-lg font-semibold text-gray-700">Total Orders</h3>
//           <p className="text-3xl font-bold text-red-900">{ordersCount}</p>
//         </div>
//         <ShoppingCart className="w-12 h-12 text-red-500" />
//       </div>

//       {/* Total Customers */}
//       <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
//         <div>
//           <h3 className="text-lg font-semibold text-gray-700">Total Customers</h3>
//           <p className="text-3xl font-bold text-yellow-900">{customCount}</p>
//         </div>
//         <Users className="w-12 h-12 text-yellow-500" />
//       </div>

//       {/* Traffic Analytics */}
//       <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
//         <div>
//           <h3 className="text-lg font-semibold text-gray-700">Total Revenue</h3>
//           <p className="text-3xl font-bold text-green-900">{Number(totalRevenue).toFixed(2)} </p>
//         </div>
//         <DollarSign className="w-12 h-12 text-green-500" />
//       </div>
//     </div>


// <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//   {/* Traffic Chart */}
//   <div className="bg-white p-6 overflow-hidden shadow-sm sm:rounded-lg">
//     <Chart type={"bar"} data={{
//       labels: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
//       datasets: [{ label: "Traffic", data: [2112, 2343, 2545, 3423, 2365, 1985, 987] }]
//     }} />
//   </div>

//   {/* Sales Chart */}
//   <div className="bg-white p-6 overflow-hidden shadow-sm sm:rounded-lg">
//     {/* <ReactCalendar /> */}
//     <Chart type={"line"} data={{
//       labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
//       datasets: [{ label: "Sales", data: [500, 700, 800, 1200, 1500, 1700], borderColor: "#4F46E5" }]
//     }} />
//   </div>



//   {/* Orders Chart */}
//   <div className="bg-white p-6 overflow-hidden shadow-sm sm:rounded-lg">
//     {/* <Chart type={"pie"} data={{
//       labels: ["Completed", "Pending", "Canceled"],
//       datasets: [{ data: [65, 20, 15], backgroundColor: ["#34D399", "#FBBF24", "#EF4444"] }]
//     }} /> */}
//                     <div className="bg-white p-6 overflow-hidden">
//                     <h2 className="text-xl font-bold mb-4">👑 Top Customers</h2>
//                     <table className="min-w-full text-left table-auto">
//                         <thead>
//                             <tr>
//                                 <th className="py-2 px-4">Customer</th>
//                                 <th className="py-2 px-4">Total Spent</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {topCustomers.map((customer, index) => (
//                                 <tr key={index} className="border-b">
//                                     <td className="py-2 px-4">{customer.name}</td>
//                                     <td className="py-2 px-4">${Number(customer.total_spent).toFixed(2)}</td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//   </div>

//   {/* Revenue Chart */}
//   <div className="bg-white  p-6 overflow-hidden shadow-sm sm:rounded-lg">
//     {/* <Chart type={"doughnut"} data={{
//       labels: ["Product A", "Product B", "Product C"],
//       datasets: [{ data: [12000, 8500, 6000], backgroundColor: ["#6366F1", "#EC4899", "#F59E0B"] }]
//     }} /> */}
//       <div className="bg-white p-6 overflow-hidden">
//                     <h2 className="text-xl font-bold mb-4">🛒 Recent Orders</h2>
//                     <table className="min-w-full text-left table-auto">
//                         <thead>
//                             <tr>
//                                 <th className="py-2 px-4">Order ID</th>
//                                 <th className="py-2 px-4">Customer ID</th>
//                                 <th className="py-2 px-4">Total</th>
//                                 <th className="py-2 px-4">Status</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {recentOrders.map((order, index) => (
//                                 <tr key={index} className="border-b">
//                                     <td className="py-2 px-4">{order.id}</td>
//                                     <td className="py-2 px-4">{order.user_id}</td>
//                                     <td className="py-2 px-4">${Number(order.total_price).toFixed(2)}</td>
//                                     <td className="py-2 px-4">{order.status}</td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//   </div>
// </div>

//     </AdminLayout>
    
//         </>
//     );
// }

import { Head, Link } from '@inertiajs/react';
import Chart from '@/Components/Chart';
import AdminLayout from '@/Layouts/AdminLayout';
import { 
  DollarSign, 
  Package, 
  Users, 
  ShoppingCart, 
  TrendingUp, 
  ChevronRight,
  ArrowUp,
  ArrowDown,
  Award,
  Clock,
  MoreHorizontal
} from "lucide-react";
import { usePage } from '@inertiajs/react';

export default function Dashboard(props) {
  const { 
    auth,
    ordersCount,
    productCount,
    customCount, 
    recentOrders, 
    totalRevenue, 
    topCustomers,
    productGrowth,
    orderGrowth,
    customerGrowth,
    revenueGrowth,
    monthlySales,
    dailyOrders
  } = usePage().props; 

  const salesLabels = Object.keys(monthlySales);
  const salesData = Object.values(monthlySales); 

  const stats = [
    {
      title: "Products",
      count: productCount,
      growth: productGrowth,
      icon: <Package size={20} />,
      color: "from-blue-400 to-indigo-600",
      lightColor: "bg-blue-50",
      textColor: "text-blue-600",
      route: route('admin.products.index')
    },
    {
      title: "Orders",
      count: ordersCount,
      growth: orderGrowth,
      icon: <ShoppingCart size={20} />,
      color: "from-purple-400 to-fuchsia-600",
      lightColor: "bg-purple-50",
      textColor: "text-purple-600",
      route: route('admin.orders.index')
    },
    {
      title: "Customers",
      count: customCount,
      growth: customerGrowth,
      icon: <Users size={20} />,
      color: "from-amber-400 to-orange-600",
      lightColor: "bg-amber-50",
      textColor: "text-amber-600",
      route: route('admin.customers.index')
    },
    {
      title: "Revenue",
      count: totalRevenue,
      growth: revenueGrowth,
      icon: <DollarSign size={20} />,
      color: "from-emerald-400 to-green-600",
      lightColor: "bg-green-50",
      textColor: "text-green-600",
      route: route('admin.reports.index'),
      isCurrency: true,
      routeText: "Reports"
    }
  ];
  
  // Modern Stat Card component
  const StatCard = ({ data }) => {
    const formattedCount = data.isCurrency 
      ? `$${Number(data.count).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` 
      : data.count;
      
    return (
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:translate-y-px group">
        <div className="h-1.5 w-full bg-gradient-to-r" style={{ backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))` }}>
          <div className={`h-full w-full bg-gradient-to-r ${data.color}`}></div>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={`${data.lightColor} ${data.textColor} p-3 rounded-2xl`}>
              {data.icon}
            </div>
            <div className="flex items-center">
              <button className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreHorizontal size={18} />
              </button>
            </div>
          </div>
          
          <h3 className="text-gray-500 font-medium text-sm mb-1">{data.title}</h3>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">{formattedCount}</h2>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className={`flex items-center rounded-full px-2 py-1 ${data.growth > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                {data.growth > 0 ? (
                  <ArrowUp size={14} className="mr-1" />
                ) : (
                  <ArrowDown size={14} className="mr-1" />
                )}
                <span className="text-xs font-semibold">
                  {Math.abs(data.growth)}%
                </span>
              </div>
              <span className="text-xs text-gray-500 ml-2">vs last month</span>
            </div>
            
            <Link href={data.route} className={`flex items-center text-xs font-medium transition-colors ${data.textColor} hover:underline`}>
              {data.routeText || "View all"}
              <ChevronRight size={14} className="ml-0.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  };
    
  return (
    <AdminLayout auth={auth}>
      <Head title="Dashboard" />
      
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">
          Welcome back, <span className="text-indigo-600">{auth.user.name}</span>
        </h1>
        <p className="text-gray-500 mt-1">Here's what's happening with your store today.</p>
      </div>

      {/* Modern Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatCard key={index} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Traffic Chart */}
        <div className="bg-white p-6 rounded-xl  border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Daily Orders</h3>
              <p className="text-sm text-gray-500">Number of orders per day</p>
            </div>
            <div className="flex items-center">
              <TrendingUp size={16} className="text-indigo-500 mr-1" />
              <span className="text-sm font-medium text-indigo-500">+ {Math.abs(orderGrowth)}%</span>
            </div>
          </div>
          <Chart 
            type={"bar"} 
            data={{
              labels:dailyOrders.labels,
              datasets: [{ 
                label: "orders", 
                data: dailyOrders.data,
                backgroundColor: "#4F46E5",
                borderRadius: 6,
                tension: 0.3,
                fill: true
              }]
            }} 
            options={{
              plugins: {
                legend: {
                  display: false
                }
              },
              scales: {
                y: {
                  beginAtZero: true,
                  grid: {
                    display: false,
                    borderDash: [5, 5]
                  }
                },
                x: {
                  grid: {
                    display: false
                  }
                }
              }
            }}
          />
        </div>

        {/* Sales Chart */}
        <div className="bg-white p-6 rounded-xl  border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Monthly Sales</h3>
              <p className="text-sm text-gray-500">Revenue trends over time</p>
            </div>
            <div className="flex items-center">
              <TrendingUp size={16} className="text-green-500 mr-1" />
              <span className="text-sm font-medium text-green-500">+ {Math.abs(revenueGrowth)}%</span>
              <span className="text-xs text-gray-500 ml-2">vs last month</span>
            </div>
          </div>
          <Chart 
            type={"line"} 
            data={{
              labels: salesLabels,
              datasets: [{ 
                label: "Sales", 
                data:salesData, 
                borderColor: "#4F46E5",
                backgroundColor: "rgba(79, 70, 229, 0.1)",
                fill: true,
                tension: 0.4,
                pointBackgroundColor: "#ffffff",
                pointBorderColor: "#4F46E5",
                pointBorderWidth: 2,
                pointRadius: 4
              }]
            }}
            options={{
              plugins: {
                legend: {
                  display: false
                }
              },
              scales: {
                y: {
                  beginAtZero: true,
                  grid: {
                    display: true,
                    borderDash: [5, 5]
                  }
                },
                x: {
                  grid: {
                    display: false
                  }
                }
              }
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Customers */}
        <div className="bg-white p-6 rounded-xl border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Top Customers</h3>
              <p className="text-sm text-gray-500">Customers with highest spending</p>
            </div>
            <div className="flex items-center">
              <Award size={16} className="text-amber-500 mr-1" />
              <span className="text-sm font-medium text-amber-500">Top Performers</span>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="py-3 px-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Total Spent</th>
                </tr>
              </thead>
              <tbody>
                {topCustomers.map((customer, index) => (
                  <tr key={index} className={`${index !== topCustomers.length - 1 ? 'border-b border-gray-100' : ''} hover:bg-gray-50`}>
                    <td className="py-3 px-4">
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center mr-3 text-indigo-700 font-medium">
                          {customer.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-medium text-gray-800">{customer.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right font-medium text-gray-800">${Number(customer.total_spent).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-4 text-center">
            <Link href={route('admin.customers.index')} className="text-sm text-indigo-600 hover:text-indigo-800 font-medium inline-flex items-center">
              View all customers
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>

        {/* Recent Orders */}
<<<<<<< HEAD
        <div className="bg-white p-6 rounded-xl  border border-gray-100">
=======
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
>>>>>>> 8fc1ab6173e6d3abd4c169a2c4d725b87e3046b2
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Recent Orders</h3>
              <p className="text-sm text-gray-500">Latest transactions in your store</p>
            </div>
            <div className="flex items-center">
              <Clock size={16} className="text-purple-500 mr-1" />
              <span className="text-sm font-medium text-purple-500">Recent Activity</span>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="py-3 px-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                  <th className="py-3 px-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, index) => (
                  <tr key={index} className={`${index !== recentOrders.length - 1 ? 'border-b border-gray-100' : ''} hover:bg-gray-50`}>
                    <td className="py-3 px-4 font-medium text-gray-800">#{order.id}</td>
                    <td className="py-3 px-4 text-gray-600">ID: {order.user_id}</td>
                    <td className="py-3 px-4 text-right font-medium text-gray-800">${Number(order.total_price).toFixed(2)}</td>
                    <td className="py-3 px-4 text-right">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        order.status === 'completed' ? 'bg-green-100 text-green-800' : 
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-red-100 text-red-800'
                      }`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-4 text-center">
            <Link href={route('admin.orders.index')} className="text-sm text-indigo-600 hover:text-indigo-800 font-medium inline-flex items-center">
              View all orders
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}