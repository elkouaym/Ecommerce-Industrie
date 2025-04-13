import { usePage, Link, router } from "@inertiajs/react";
import { useState } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Plus, Trash2, Edit } from "lucide-react";

const Index = () => {
    const { admins, flash, auth } = usePage().props;

    return (
        <AdminLayout auth={auth}>
            <div className="p-6 bg-white shadow-md rounded-lg">
                <h2 className="text-2xl font-bold mb-4">Manage Admin Users</h2>

                {/* Success Message */}
                {/* {flash.success && (
                    <div className="bg-green-500 text-white p-2 rounded mb-4">{flash.success}</div>
                )} */}

                <table className="w-full border-collapse border mt-4">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="border p-2">#</th>
                            <th className="border p-2">Name</th>
                            <th className="border p-2">Roles</th>
                            <th className="border p-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {admins.map((admin, index) => (
                            <tr key={admin.id} className="border">
                                <td className="border p-2">{index + 1}</td>
                                <td className="border p-2">{admin.name}</td>
                                <td className="border p-2">
                                    {/* Show roles as text */}
                                    {admin.roles.map(role => (
                                        <span key={role.id} className="inline-block px-2 py-1 bg-blue-200 rounded text-sm mr-2">
                                            {role.name}
                                        </span>
                                    ))}
                                </td>
                                <td className="border p-2 flex gap-2">
                                    <Link
                                        href={route("admin.users.edit", admin.id)}
                                        className="bg-yellow-500 text-white p-1 rounded"
                                    >
                                        <Edit size={16} />
                                    </Link>
                                    <Link
                                        href={route("admin.users.destroy", admin.id)}
                                        method="delete"
                                        as="button"
                                        className="bg-red-500 text-white p-1 rounded"
                                    >
                                        <Trash2 size={16} />
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
};

export default Index;
