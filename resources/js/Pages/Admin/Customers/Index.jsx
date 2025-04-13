// import React, { useState, useEffect } from "react";
// import AdminLayout from "@/Layouts/AdminLayout";
// import { router } from "@inertiajs/react";

// const Index = ({ customers, auth }) => {
//   // State to store the filter criteria
//   const [filter, setFilter] = useState({
//     name: "",
//     email: "",
//     start_date: "",
//     end_date: "",
//   });

//   // State to store filtered customers
//   const [filteredCustomers, setFilteredCustomers] = useState(customers);

//   // Handle filter changes
//   const handleFilterChange = (e) => {
//     const { name, value } = e.target;
//     setFilter((prevFilter) => ({
//       ...prevFilter,
//       [name]: value,
//     }));
//   };

//   // Filter customers based on the current filter state
//   useEffect(() => {
//     let filtered = customers;

//     if (filter.name) {
//       filtered = filtered.filter((customer) =>
//         customer.name.toLowerCase().includes(filter.name.toLowerCase())
//       );
//     }

//     if (filter.email) {
//       filtered = filtered.filter((customer) =>
//         customer.email.toLowerCase().includes(filter.email.toLowerCase())
//       );
//     }

//     if (filter.start_date && filter.end_date) {
//       filtered = filtered.filter((customer) => {
//         const customerDate = new Date(customer.created_at);
//         const startDate = new Date(filter.start_date);
//         const endDate = new Date(filter.end_date);
//         return customerDate >= startDate && customerDate <= endDate;
//       });
//     }

//     setFilteredCustomers(filtered);
//   }, [filter, customers]);

//   const handleSeeDetails = (customerId) => {
//     router.visit(route("admin.customers.show", customerId));
//   };

//   return (
//     <AdminLayout auth={auth}>
//       <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
//         <h1 className="text-3xl font-semibold mb-6">Customers</h1>

//         {/* Filter Form */}
//         <form className="mb-6 flex flex-wrap gap-4">
//           <div className="flex flex-col w-full sm:w-1/3">
//             <label className="text-sm font-semibold mb-2" htmlFor="name">
//               Name
//             </label>
//             <input
//               type="text"
//               id="name"
//               name="name"
//               value={filter.name}
//               onChange={handleFilterChange}
//               className="border border-gray-300 rounded-lg px-4 py-2"
//             />
//           </div>

//           <div className="flex flex-col w-full sm:w-1/3">
//             <label className="text-sm font-semibold mb-2" htmlFor="email">
//               Email
//             </label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={filter.email}
//               onChange={handleFilterChange}
//               className="border border-gray-300 rounded-lg px-4 py-2"
//             />
//           </div>

//           <div className="flex flex-col w-full sm:w-1/3">
//             <label className="text-sm font-semibold mb-2" htmlFor="start_date">
//               Start Date
//             </label>
//             <input
//               type="date"
//               id="start_date"
//               name="start_date"
//               value={filter.start_date}
//               onChange={handleFilterChange}
//               className="border border-gray-300 rounded-lg px-4 py-2"
//             />
//           </div>

//           <div className="flex flex-col w-full sm:w-1/3">
//             <label className="text-sm font-semibold mb-2" htmlFor="end_date">
//               End Date
//             </label>
//             <input
//               type="date"
//               id="end_date"
//               name="end_date"
//               value={filter.end_date}
//               onChange={handleFilterChange}
//               className="border border-gray-300 rounded-lg px-4 py-2"
//             />
//           </div>
//         </form>

//         {/* Customer Table */}
//         <table className="min-w-full bg-white shadow-md rounded-lg">
//           <thead>
//             <tr>
//               <th className="py-2 px-4 text-left">Name</th>
//               <th className="py-2 px-4 text-left">Email</th>
//               <th className="py-2 px-4 text-left">Joined</th>
//               <th className="py-2 px-4">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredCustomers.map((customer) => (
//               <tr key={customer.id}>
//                 <td className="py-2 px-4">{customer.name}</td>
//                 <td className="py-2 px-4">{customer.email}</td>
//                 <td className="py-2 px-4">
//                   {new Date(customer.created_at).toLocaleDateString()}
//                 </td>
//                 <td className="py-2 px-4">
//                   <button
//                     onClick={() => handleSeeDetails(customer.id)}
//                     className="text-blue-600 hover:text-blue-800"
//                   >
//                     See Details
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </AdminLayout>
//   );
// };

// export default Index;


import React, { useState, useEffect } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { router } from "@inertiajs/react";
import { Table, Input, DatePicker, Button, Row, Col } from "antd";
import moment from "moment";
// import "antd/dist/antd.css";  // Import Ant Design styles

const { RangePicker } = DatePicker;

const Index = ({ customers, auth }) => {
  // State to store the filter criteria
  const [filter, setFilter] = useState({
    name: "",
    email: "",
    start_date: null,
    end_date: null,
  });

  // State to store filtered customers
  const [filteredCustomers, setFilteredCustomers] = useState(customers);

  // Handle filter changes
  const handleFilterChange = (value, name) => {
    setFilter((prevFilter) => ({
      ...prevFilter,
      [name]: value,
    }));
  };

  // Filter customers based on the current filter state
  useEffect(() => {
    let filtered = customers;

    if (filter.name) {
      filtered = filtered.filter((customer) =>
        customer.name.toLowerCase().includes(filter.name.toLowerCase())
      );
    }

    if (filter.email) {
      filtered = filtered.filter((customer) =>
        customer.email.toLowerCase().includes(filter.email.toLowerCase())
      );
    }

    if (filter.start_date && filter.end_date) {
      filtered = filtered.filter((customer) => {
        const customerDate = new Date(customer.created_at);
        const startDate = new Date(filter.start_date);
        const endDate = new Date(filter.end_date);
        return customerDate >= startDate && customerDate <= endDate;
      });
    }

    setFilteredCustomers(filtered);
  }, [filter, customers]);

  const handleSeeDetails = (customerId) => {
    router.visit(route("admin.customers.show", customerId));
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Joined",
      dataIndex: "created_at",
      key: "created_at",
      render: (text) => new Date(text).toLocaleDateString(),
    },
    {
      title: "Actions",
      key: "actions",
      render: (text, record) => (
        <Button
          type="link"
          onClick={() => handleSeeDetails(record.id)}
        >
          See Details
        </Button>
      ),
    },
  ];

  return (
    <AdminLayout auth={auth}>
      <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold mb-6">Customers</h1>

        {/* Filter Form */}
        <div className="mb-6">
          <h2 className="text-xl mb-4">Filter Customers</h2>
          <Row gutter={16}>
            <Col span={6}>
              <Input
                placeholder="Search by Name"
                value={filter.name}
                onChange={(e) => handleFilterChange(e.target.value, "name")}
                allowClear
              />
            </Col>
            <Col span={6}>
              <Input
                placeholder="Search by Email"
                value={filter.email}
                onChange={(e) => handleFilterChange(e.target.value, "email")}
                allowClear
              />
            </Col>
            <Col span={6}>
              <RangePicker
                format="YYYY-MM-DD"
                value={[
                  filter.start_date ? moment(filter.start_date) : null,
                  filter.end_date ? moment(filter.end_date) : null,
                ]}
                onChange={(dates) => {
                  handleFilterChange(dates ? dates[0]?.format("YYYY-MM-DD") : null, "start_date");
                  handleFilterChange(dates ? dates[1]?.format("YYYY-MM-DD") : null, "end_date");
                }}
                style={{ width: "100%" }}
              />
            </Col>
            <Col span={6}>
              <Button
                type="primary"
                onClick={() => setFilter({ name: "", email: "", start_date: "", end_date: "" })}
                style={{ width: "100%" }}
              >
                Reset Filters
              </Button>
            </Col>
          </Row>
        </div>

        {/* Customer Table */}
        <Table
          columns={columns}
          dataSource={filteredCustomers}
          rowKey="id"
          pagination={false}
          bordered
        />
      </div>
    </AdminLayout>
  );
};

export default Index;
