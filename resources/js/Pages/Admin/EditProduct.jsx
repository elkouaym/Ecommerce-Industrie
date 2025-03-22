import React, { useState, useEffect } from 'react';
import { Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

const EditProduct = ({ product, categories, selectedCategories }) => {
    const [form, setForm] = useState({
        name: product.name || '',
        description: product.description || '',
        price: product.price || '',
        image: null,
        category_ids: product.categories?.map(category => category.id) || [] // Set selected categories
    });
    console.log("Form Data:", form);


    useEffect(() => {
        // Ensure the initial categories are properly set when product data is loaded
        setForm((prevForm) => ({
            ...prevForm,
            category_ids: product.categories?.map(category => category.id) || []
        }));
    }, [product]);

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

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     console.log("Form Data:", form);
    //     const formData = new FormData();
    //     formData.append('name', form.name);
    //     formData.append('description', form.description);
    //     formData.append('price', form.price);
    //     if (form.image) formData.append('image', form.image);
    //     form.category_ids.forEach((id) => formData.append('category_ids[]', id));

    //     // Use PUT instead of PATCH for updating the product
    //     router.put(route('admin.products.update', product.id), formData); 
    // };

    const [errors, setErrors] = useState({});

const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('_method', 'PUT');
    formData.append('name', form.name);
    formData.append('description', form.description);
    formData.append('price', form.price);
    if (form.image) formData.append('image', form.image);
    form.category_ids.forEach((id) => formData.append('category_ids[]', id));

    router.post(route('admin.products.update', product.id), formData, {
        onError: (errors) => {
            setErrors(errors);
        },
    });
};

    return (
        <AdminLayout>
        <div className="max-w-lg mx-auto bg-white shadow-md p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Edit Product</h2>
            <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
                <div>
                    <label className="block font-semibold">Product Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    // required
                    />
                            {errors.name && <p className="text-red-500">{errors.name}</p>}
                </div>

                <div>
                    <label className="block font-semibold">Description:</label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                        // required
                    ></textarea>  
                  {errors.description && <p className="text-red-500">{errors.description}</p>}
                </div>

                <div>
                    <label className="block font-semibold">Price:</label>
                    <input
                        type="number"
                        name="price"
                        value={form.price}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                        // required
                    />
                 {errors.price && <p className="text-red-500">{errors.price}</p>}
                </div>

                {/* Show the current image if it exists */}
                {product.image && (
                    <div>
                        <label className="block font-semibold">Current Image:</label>
                        <img src={`/storage/${product.image}`} alt="Product" className="w-40 h-40 object-contain mb-4" />
                        {errors.image && <p className="text-red-500">{errors.image}</p>}
                    </div>
                )}

                <div>
                    <label className="block font-semibold">Product Image:</label>
                    <input
                        type="file"
                        onChange={handleFileChange}
                        className="w-full p-2 border rounded"
                        accept="image/*"
                    />
                </div>

                <div>
                    <label className="block font-semibold">Categories:</label>
                    <select
                        multiple
                        name="category_ids[]"
                        value={form.category_ids} // Ensure categories are selected
                        onChange={handleCategoryChange}
                        className="w-full p-2 border rounded"
                        // required
                    >
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                    {errors.category_ids && <p className="text-red-500">{errors.category_ids}</p>}
                </div>

                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
                    Update Product
                </button>

                <Link
                    href={route('admin.products.index')}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                    Back
                </Link>
            </form>
        </div>
        </AdminLayout>
    );
};

export default EditProduct;
