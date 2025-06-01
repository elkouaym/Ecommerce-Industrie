import React from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { toast, ToastContainer } from 'react-toastify';
import { Table, Button, Image, Popconfirm, Tag, Space } from 'antd';
import { Edit, Trash2 } from 'lucide-react';

const ProductIndex = ({ products = [] }) => {
    const { auth } = usePage().props;

    const deleteProduct = (id) => {
        router.delete(route('admin.products.destroy', id));
        toast.error("Product Deleted Successfully!");
    };

    console.log(products);
    

    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            sorter: (a, b) => a.name.localeCompare(b.name),
            sortDirections: ['ascend', 'descend'],
        },
        {
            title: 'Categories',
            dataIndex: 'categories',
            key: 'categories',
            render: (categories) => (
                <>
                    {categories.map((category) => (
                        <Tag color="blue" key={category.id}>{category.name}</Tag>
                    ))}
                </>
            ),
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
        },
        {
            title: 'Image',
            dataIndex: 'image',
            key: 'image',
            render: (image, record) => (
                <Image
                    width={60}
                    src={image ? `/storage/${image}` : '/default-image.jpg'}
                    alt={record.name}
                    style={{ objectFit: 'cover' }}
                />
            ),
        },
        {
            title: 'Price',
            dataIndex: 'price',
            key: 'price',
            render: (price) => `${price} DH`,
            sorter: (a, b) => a.price.localeCompare(b.price),
            sortDirections: ['ascend', 'descend'],
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                <Link href={route('admin.products.edit', record.id)}>
                    <Button
                        type="primary"
                        icon={<Edit size={16} />}
                        className="mr-2 bg-blue-600"
                        style={{ marginRight: 8 }}
                    >
                        {/* Edit */}
                    </Button>
                </Link>
                 <Popconfirm
                        title="Are you sure to delete this category?"
                        onConfirm={() => deleteProduct(record.id)}
                        okText="Yes"
                        cancelText="No"
                    >
                        <Button danger icon={<Trash2 size={16} />} />
                </Popconfirm>
            </Space>
            ),
        },
    ];

    return (
        <AdminLayout auth={auth}>
             <Head title="Products" />
            <ToastContainer />
            <div className="p-6 ">
                <h1 className="text-center font-bold mb-4">Manage Products</h1>

                <Link
                    href={route('admin.products.create')}
                >
                    <Button type="primary" className="mb-4  bg-blue-600 p-4 ">Create Product</Button>
                </Link>

                <Table
                    dataSource={products}
                    columns={columns}
                    rowKey="id"
                    pagination={{ pageSize: 10 }}
                    bordered
                />
            </div>
        </AdminLayout>
    );
};

export default ProductIndex;
