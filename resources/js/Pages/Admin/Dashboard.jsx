import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import Card from '@/Components/Card';
import Chart from '@/Components/Chart';
import AdminLayout from '@/Layouts/AdminLayout';
import { BarChart, Package, Users, ShoppingCart } from "lucide-react";
import { usePage } from '@inertiajs/react';

export default function Dashboard(props) {
    const { auth } = usePage().props;
    return (
        // <AuthenticatedLayout
        //     user={auth.user}
        // >
        //     <Head title="Dashboard" />

        //     <div className="py-12">
        //         <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
        //             <div className="p-6 text-gray-900">Welcome back, <strong>{auth.user.name}</strong> ! We've missed you. 👋</div>
        //             <div className="grid gap-4">
        //                 <Card className="row-start-2" title="Sales" badge="NEW" stat="14%" statDesc="Since yesterday"><p className="mb-4 text-base text-neutral-600 dark:text-neutral-200">
        //                     Some quick example text to build on the card title and make up the
        //                     bulk of the card's content.
        //                 </p></Card>
        //                 <Card className="row-start-2" title="Users"><p className="mb-4 text-base text-neutral-600 dark:text-neutral-200">
        //                     Some quick example text to build on the card title and make up the
        //                     bulk of the card's content.
        //                 </p></Card>
        //                 <Card className="row-start-2" title="Expenses"><p className="mb-4 text-base text-neutral-600 dark:text-neutral-200">
        //                     Some quick example text to build on the card title and make up the
        //                     bulk of the card's content.
        //                 </p></Card>
        //             </div>

        //             <div className="mt-4 bg-white p-6 overflow-hidden shadow-sm sm:rounded-lg">
        //                 <Chart type={"bar"} data={{
        //                     labels: [
        //                         "Monday",
        //                         "Tuesday",
        //                         "Wednesday",
        //                         "Thursday",
        //                         "Friday",
        //                         "Saturday",
        //                         "Sunday",
        //                     ],
        //                     datasets: [
        //                         {
        //                             label: "Traffic",
        //                             data: [2112, 2343, 2545, 3423, 2365, 1985, 987],
        //                         },
        //                     ],
        //                 }} /></div><div className="mt-4 bg-white overflow-hidden shadow-sm sm:rounded-lg">
        //                 <div className="flex flex-col">
        //                     <div className="overflow-x-auto sm:-mx-6 lg:-mx-8">
        //                         <div className="inline-block min-w-full py-2 sm:px-6 lg:px-8">
        //                             <div className="overflow-hidden">
        //                                 <table className="min-w-full text-left text-sm font-light">
        //                                     <thead className="border-b font-medium dark:border-neutral-500">
        //                                         <tr>
        //                                             <th scope="col" className="px-6 py-4">#</th>
        //                                             <th scope="col" className="px-6 py-4">First</th>
        //                                             <th scope="col" className="px-6 py-4">Last</th>
        //                                             <th scope="col" className="px-6 py-4">Handle</th>
        //                                         </tr>
        //                                     </thead>
        //                                     <tbody>
        //                                         <tr className="border-b border-primary-200 bg-primary-100 text-neutral-800">
        //                                             <td className="whitespace-nowrap px-6 py-4 font-medium">1</td>
        //                                             <td className="whitespace-nowrap px-6 py-4">Mark</td>
        //                                             <td className="whitespace-nowrap px-6 py-4">Otto</td>
        //                                             <td className="whitespace-nowrap px-6 py-4">@mdo</td>
        //                                         </tr>
        //                                         <tr className="border-b border-secondary-200 bg-secondary-100 text-neutral-800">
        //                                             <td className="whitespace-nowrap px-6 py-4 font-medium">2</td>
        //                                             <td className="whitespace-nowrap px-6 py-4">Jacob</td>
        //                                             <td className="whitespace-nowrap px-6 py-4">Thornton</td>
        //                                             <td className="whitespace-nowrap px-6 py-4">@fat</td>
        //                                         </tr>
        //                                         <tr className="border-b border-success-200 bg-success-100 text-neutral-800">
        //                                             <td className="whitespace-nowrap px-6 py-4 font-medium">3</td>
        //                                             <td className="whitespace-nowrap px-6 py-4">Larry</td>
        //                                             <td className="whitespace-nowrap px-6 py-4">Wild</td>
        //                                             <td className="whitespace-nowrap px-6 py-4">@twitter</td>
        //                                         </tr>
        //                                     </tbody>
        //                                 </table>
        //                             </div>
        //                         </div>
        //                     </div>
        //                 </div>
        //             </div>
        //         </div>
        //     </div>
        // </AuthenticatedLayout>
        <>
        <AdminLayout auth={auth}>

        <h2 className="text-2xl m-3 font-bold text-gray-800 animate-fade-in">
            Welcome, <span className="text-blue-600">{auth.user.name}</span> 👋
        </h2>


        <div className="grid grid-cols-1 mb-5 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Products */}
      <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-700">Total Products</h3>
          <p className="text-2xl font-bold text-gray-900">1,245</p>
        </div>
        <Package className="w-12 h-12 text-blue-500" />
      </div>

      {/* Total Orders */}
      <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-700">Total Orders</h3>
          <p className="text-2xl font-bold text-gray-900">3,842</p>
        </div>
        <ShoppingCart className="w-12 h-12 text-green-500" />
      </div>

      {/* Total Customers */}
      <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-700">Total Customers</h3>
          <p className="text-2xl font-bold text-gray-900">8,429</p>
        </div>
        <Users className="w-12 h-12 text-yellow-500" />
      </div>

      {/* Traffic Analytics */}
      <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-700">Traffic</h3>
          <p className="text-2xl font-bold text-gray-900">12,304</p>
        </div>
        <BarChart className="w-12 h-12 text-red-500" />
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
    <Chart type={"line"} data={{
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [{ label: "Sales", data: [500, 700, 800, 1200, 1500, 1700], borderColor: "#4F46E5" }]
    }} />
  </div>

  {/* Orders Chart */}
  <div className="bg-white p-6 overflow-hidden shadow-sm sm:rounded-lg">
    <Chart type={"pie"} data={{
      labels: ["Completed", "Pending", "Canceled"],
      datasets: [{ data: [65, 20, 15], backgroundColor: ["#34D399", "#FBBF24", "#EF4444"] }]
    }} />
  </div>

  {/* Revenue Chart */}
  <div className="bg-white  p-6 overflow-hidden shadow-sm sm:rounded-lg">
    <Chart type={"doughnut"} data={{
      labels: ["Product A", "Product B", "Product C"],
      datasets: [{ data: [12000, 8500, 6000], backgroundColor: ["#6366F1", "#EC4899", "#F59E0B"] }]
    }} />
  </div>
</div>

    </AdminLayout>
    
        </>
    );
}
