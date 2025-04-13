// import React from "react";
// import { Head, Link } from "@inertiajs/react";

// const OrdersIndex = ({ orders }) => {
//     return (
//         <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
//             <Head title="Your Orders" />
//             <h1 className="text-2xl font-bold mb-4">Your Orders</h1>

//             {orders.map((order) => (
//                   <div key={order.id} className="border p-4 rounded-lg shadow-md">
//                       <h2 className="text-lg font-semibold">Order #{order.id}</h2>
//                       <p className="text-sm font-semibold">Placed on : {order.created_at}</p>
//                       <p className={`font-bold px-2 py-1 rounded-md text-white inline-block
//                             ${order.status === 'pending' ? 'bg-yellow-500' :
//                               order.status === 'shipped' ? 'bg-blue-500' :
//                               order.status === 'delivered' ? 'bg-green-500' :
//                               order.status === 'cancelled' ? 'bg-red-500' :
//                               'bg-gray-500'}
//                           `}>
//                           {order.status}
//                       </p>
//                       <p>Total: ${order.total_price}</p>

//                       <ul className="mt-2">
//                           {order.order_items?.map((item, index) => (
//                               <li key={index} className="flex justify-between p-2 border-b">
//                                   <span>{item.product?.name || "Unknown Product"}</span>
//                                   <span>{item.quantity} x ${item.price}</span>
//                               </li>
//                           ))}
//                       </ul>
//                   </div>
//               ))}


//             <Link
//                 href={route("dashboard")} // Change this to the actual route for products
//                 className="mt-4 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//             >
//                 Continue Shopping
//             </Link>
//         </div>
//     );
// };

// export default OrdersIndex;

import React from "react";
import { Head, Link } from "@inertiajs/react";
import Authenticated from "@/Layouts/AuthenticatedLayout";

const OrdersIndex = ({ orders, auth }) => {
    return (
            <Authenticated user={auth.user}>
        <div className="container-fluid px-5 mt-36">
            <Head title="Your Orders" />
            <nav aria-label="breadcrumb">
                      <ol class="breadcrumb">
                      <li class="breadcrumb-item"><a href="/">Home</a></li>
                      <li class="breadcrumb-item active" aria-current="page">Orders</li>
                      </ol>
                  </nav>
            <h1 className="text-center text-primary mb-5 display-4 fw-bold">Your Orders</h1>

            {orders.length === 0 ? (
                <p className="text-center text-muted fs-5">You don't have any orders yet.</p>
            ) : (
                orders.map((order, index) => (
                    <div key={index} className="card shadow-sm mb-4 p-4 border-0">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <span className="text-muted">Placed on: {new Date(order.created_at).toLocaleDateString()}</span>
                            <span className={`badge fs-6 font-bold px-4 ms-3 py-2 rounded-full inline-block text-white
                                ${order.status === 'pending' ? 'bg-warning' :
                                  order.status === 'shipped' ? 'bg-primary' :
                                  order.status === 'delivered' ? 'bg-success' :
                                  order.status === 'cancelled' ? 'bg-danger' : 'bg-secondary'}
                            `}>
                                {order.status}
                            </span>
                        </div>

                        <h3 className="text-primary fw-bold ">Total: ${order.total_price}</h3>

                        <ul className="list-group mt-3">
                            {order.order_items?.map((item, index) => (
                                <li key={index} className="list-group-item d-flex justify-content-between">
                                    <span>{item.product?.name || "Unknown Product"}</span>
                                    <span>{item.quantity} x ${item.price}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))
            )}

            <div className="text-center mt-5">
                <Link
                    href={route("dashboard")}
                    className="btn btn-primary btn-lg px-4"
                >
                    Continue Shopping
                </Link>
            </div>
        </div>
        </Authenticated>
    );
};

export default OrdersIndex;
