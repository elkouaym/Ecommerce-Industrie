import AdminLayout from "@/Layouts/AdminLayout";
import React from "react";
import { useForm } from "@inertiajs/react";
import { Button, Input, Table } from "antd";

const Index = ({ products }) => {
  const { data, setData, put, processing, errors } = useForm({
    quantity: 0, // Default quantity value, can be set dynamically based on the selected product
  });

  const handleUpdateStock = (productId, quantity) => {
    // Set the form data for quantity
    setData("quantity", quantity);

    // Use PUT request to update stock using Inertia's put function
    put(route("admin.stock.update", productId), {
      onSuccess: () => {
        // Handle success if needed (e.g., show a success message)
      },
      onError: () => {
        // Handle error if needed
      },
    });
  };

  return (
    <AdminLayout>
      <div className="container">
        <h1>Stock Management</h1>

        <Table
          dataSource={products}
          rowKey="id"
          columns={[
            {
              title: "Product",
              dataIndex: "name",
              key: "name",
            },
            {
              title: "Current Stock",
              dataIndex: "stock",
              key: "stock",
              render: (stock) => (stock ? stock.quantity : 0),
            },
            {
              title: "Update Stock",
              key: "updateStock",
              render: (_, product) => (
                <div className="flex items-center">
                  <Input
                    type="number"
                    // value={data.quantity} // Bind the input value to the form state
                    onChange={(e) => setData("quantity", e.target.value)} // Update the form state when the value changes
                    min="0"
                  />
                  <Button
                    onClick={() => handleUpdateStock(product.id, data.quantity)} // Use the value from the state
                    loading={processing}
                    className="ml-2"
                  >
                    Update
                  </Button>
                </div>
              ),
            },
          ]}
        />
      </div>
    </AdminLayout>
  );
};

export default Index;
