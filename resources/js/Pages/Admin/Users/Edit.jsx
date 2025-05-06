import { useState, useEffect } from "react";
import { usePage, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { toast } from "react-toastify";

const Edit = () => {
    const { admin, roles , auth } = usePage().props;
    const [name, setName] = useState(admin.name);
    const [email, setEmail] = useState(admin.email);
    const [selectedRoles, setSelectedRoles] = useState(admin.roles.map(role => role.id));

    useEffect(() => {
        // Set the initial selected roles when the admin data is available
        setSelectedRoles(admin.roles.map(role => role.id));
    }, [admin]);

    const handleRoleChange = (roleId) => {
        if (selectedRoles.includes(roleId)) {
            setSelectedRoles(selectedRoles.filter(id => id !== roleId)); // Remove role if already selected
        } else {
            setSelectedRoles([...selectedRoles, roleId]); // Add role
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        router.put(route('admin.users.updateRoles', admin.id), {
            name,
            email,
            roles: selectedRoles,
        }, {
            onSuccess: () => {
                toast.success('User updated successfully!');
            },
            onError: (errors) => {
                toast.error('Failed to update user. Please try again.');
            },
        });
    };
    return (
        <AdminLayout auth={auth}>
            <div className="p-6 bg-white shadow-md rounded-lg">
                <h2 className="text-2xl font-bold mb-4">Edit Admin User</h2>
                
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm">Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="border p-2 rounded"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="border p-2 rounded"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm">Roles</label>
                        <div className="space-y-2">
                            {roles.map((role) => (
                                <div key={role.id} className="flex items-center">
                                    <input
                                        type="checkbox"
                                        id={`role-${role.id}`}
                                        checked={selectedRoles.includes(role.id)}
                                        onChange={() => handleRoleChange(role.id)}
                                        className="mr-2"
                                    />
                                    <label htmlFor={`role-${role.id}`} className="text-sm">{role.name}</label>
                                </div>
                            ))}
                        </div>
                    </div>
                    <button type="submit" className="bg-blue-500 text-white p-2 rounded">
                        Save Changes
                    </button>
                </form>
            </div>
        </AdminLayout>
    );
};

export default Edit;
