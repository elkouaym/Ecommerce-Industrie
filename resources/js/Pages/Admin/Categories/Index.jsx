import { usePage, Link, router } from "@inertiajs/react";
import { useState } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Plus, Trash2, Edit } from "lucide-react";

const Index = () => {
    const { categories, flash } = usePage().props;
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        router.post(route("admin.categories.store"), { name });
    };

    return (
        <AdminLayout>
            <div className="p-6 bg-white shadow-md rounded-lg">
                <h2 className="text-2xl font-bold mb-4">Categories</h2>

                {/* {flash.success && (
                    <div className="bg-green-500 text-white p-2 rounded mb-4">{flash.success}</div>
                )} */}

                <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
                    <input
                        type="text"
                        className="border p-2 rounded flex-grow"
                        placeholder="Category name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <button type="submit" className="bg-blue-500 text-white p-2 rounded flex items-center">
                        <Plus size={18} className="mr-1" /> Add
                    </button>
                </form>

                <table className="w-full border-collapse border mt-4">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="border p-2">#</th>
                            <th className="border p-2">Name</th>
                            <th className="border p-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.data.map((category, index) => (
                            <tr key={category.id} className="border">
                                <td className="border p-2">{index + 1}</td>
                                <td className="border p-2">{category.name}</td>
                                <td className="border p-2 flex gap-2">
                                    <Link
                                        href={route("admin.categories.edit", category.id)}
                                        className="bg-yellow-500 text-white p-1 rounded"
                                    >
                                    <Edit size={16} />
                                    </Link>
                                    <Link
                                        href={route("admin.categories.destroy", category.id)}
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
