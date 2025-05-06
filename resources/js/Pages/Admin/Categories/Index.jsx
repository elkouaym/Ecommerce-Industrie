import { Table, Button, Input, Space, Popconfirm } from "antd";
import { usePage, Link, router } from "@inertiajs/react";
import { useEffect, useState } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Plus, Trash2, Edit } from "lucide-react";
import { toast, ToastContainer } from 'react-toastify';
import { SearchOutlined } from "@ant-design/icons";

const Index = () => {
    const { categories, flash, auth } = usePage().props;
    const [name, setName] = useState("");
    const [searchText, setSearchText] = useState("");
    const [filteredData, setFilteredData] = useState(categories.data);

    const handleSubmit = (e) => {
        e.preventDefault();

        router.post(route("admin.categories.store"), { name }, {
            onSuccess: () => setName(""),
            onError: () => toast.error("Failed to create category."),
        });
    };

    useEffect(() => {
        if (flash?.success) toast.success(flash.success);
        if (flash?.error) toast.error(flash.error);
    }, [flash]);

    // Search by category name
    useEffect(() => {
        const filtered = categories.data.filter(category =>
            category.name.toLowerCase().includes(searchText.toLowerCase())
        );
        setFilteredData(filtered);
    }, [searchText, categories.data]);

    const columns = [
        {
            title: "#ID",
            key: "index",
            render: (_, __, index) => index + 1,
        },
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
            sorter: (a, b) => a.name.localeCompare(b.name),
            filterDropdown: () => (
                <div style={{ padding: 8 }}>
                    <Input
                        placeholder="Search category"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        style={{ marginBottom: 8, display: "block" }}
                    />
                </div>
            ),
            filterIcon: () => <SearchOutlined />,
        },
        {
            title: "Created At",
            dataIndex: "created_at",
            key: "created_at",
            sorter: (a, b) => new Date(a.created_at) - new Date(b.created_at),
            render: (text) => new Date(text).toLocaleDateString("fr-FR"),
        },
        {
            title: "Actions",
            key: "actions",
            render: (_, record) => (
                                <Space>
                                <Link href={route('admin.categories.edit', record.id)}>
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
                                        onConfirm={() =>
                                            router.delete(route("admin.categories.destroy", record.id))
                                        }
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
            <div className="p-6 bg-white shadow-md rounded-lg">
                <ToastContainer />
                <h2 className="text-2xl font-bold mb-4">Categories</h2>

                <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
                    <Input
                        placeholder="Category name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="flex-grow"
                    />
                    <Button className="bg-blue-500 p-8 text-lg text-white" htmlType="submit" icon={<Plus size={18} />}>
                        Add
                    </Button>
                </form>

                <Table
                    dataSource={filteredData}
                    columns={columns}
                    rowKey="id"
                    pagination={{ pageSize: 5 }}
                />
            </div>
        </AdminLayout>
    );
};

export default Index;
