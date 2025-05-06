import React from "react";
import { usePage, Link, router, Head } from "@inertiajs/react";
import { Table, Button, Tag, Space, message, Popconfirm } from "antd";
import AdminLayout from "@/Layouts/AdminLayout";
import { Edit, Trash2 } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";

const Index = () => {
    const { admins, auth } = usePage().props;
    
    const handleDelete = (id) => {
        router.delete(route("admin.users.destroy", id), {
            onSuccess: () => toast.success("Admin User deleted successfully"),
            onError: () => toast.error("Something went wrong"),
        });
    };

    const columns = [
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Roles",
            dataIndex: "roles",
            key: "roles",
            render: (roles) => (
                <>
                    {roles.map((role) => (
                        <Tag color="blue" key={role.id}>
                            {role.name}
                        </Tag>
                    ))}
                </>
            ),
        },
        {
            title: "Joined At",
            dataIndex: "created_at",
            key: "joined_at",
            render: (created_at) => new Date(created_at).toLocaleDateString(), // format date nicely
        },
        {
            title: "Actions",
            key: "actions",
            render: (_, record) => (
                <Space>
                <Link href={route('admin.users.edit', record.id)}>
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
                    title="Are you sure you want to delete this user?"
                    onConfirm={() => handleDelete(record.id)}
                    okText="Yes"
                    cancelText="No"
                >
                    <Button
                        danger
                        icon={<Trash2 size={16} />}
                    >
                        {/* Delete */}
                    </Button>
                </Popconfirm>
            </Space>
            ),
        },
    ];

    return (
        <AdminLayout auth={auth}>
            <Head title="Manage Admin Users"/>
             <ToastContainer />
            <div className="p-6">
                <h2 className="text-4xl text-center font-bold mb-10">Manage Admin Users</h2>

                <Table
                    rowKey="id"
                    columns={columns}
                    dataSource={admins}
                    pagination={{ pageSize: 10 }}
                />
            </div>
        </AdminLayout>
    );
};

export default Index;
