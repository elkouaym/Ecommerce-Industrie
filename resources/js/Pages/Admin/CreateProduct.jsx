import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { toast } from 'react-toastify';

const CreateProduct = ({ categories }) => {

    const [form, setForm] = useState({
        name: '',
        description: '',
        price: '',
        image: null,
        category_ids: []
    });

          const {auth} = usePage().props;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        setForm((prev) => ({ ...prev, image: e.target.files[0] }));
    };

    const handleCategoryChange = (e) => {
        setForm((prev) => ({
            ...prev,
            category_ids: [...e.target.selectedOptions].map((opt) => opt.value)
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('name', form.name);
        formData.append('description', form.description);
        formData.append('price', form.price);
        if (form.image) formData.append('image', form.image);
        form.category_ids.forEach((id) => formData.append('category_ids[]', id));

        router.post(route('admin.products.store'), formData);
        toast.success("Product Created Successfuly!");
    };

    return (
        <AdminLayout auth={auth}>
             <Head title="Create Product" />
        <div className=" mx-auto bg-white shadow-md p-6 rounded-lg">
            <h2 className=" text-center font-bold mb-4">Create Product</h2>
            <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
                <div>
                    <label className="block font-semibold">Product Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                        required
                    />
                </div>

                <div>
                    <label className="block font-semibold">Description:</label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                        required
                    ></textarea>
                </div>

                <div>
                    <label className="block font-semibold">Price:</label>
                    <input
                        type="number"
                        name="price"
                        value={form.price}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                        required
                    />
                </div>

                <div>
                    <label className="block font-semibold">Product Image:</label>
                    <input
                        type="file"
                        onChange={handleFileChange}
                        className="w-full p-2 border rounded"
                        accept="image/*"
                        required
                    />
                </div>

                <div>
                    <label className="block font-semibold">Categories:</label>
                    <select
                        multiple
                        onChange={handleCategoryChange}
                        className="w-full p-2 border rounded"
                        required
                    >
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>

                <button type="submit" className=" me-3 bg-blue-600 text-white px-4 py-2 rounded">
                    Create Product
                </button>
                            <Link
                                href={route('admin.products.index')}
                                className="bg-yellow-600 text-white text-decoration-none px-4 py-2 rounded inline-block mb-4"
                            >
                                Retour 
                            </Link>
            </form>
        </div>
        </AdminLayout>
    );
};

export default CreateProduct;
