import AdminLayout from '@/Layouts/AdminLayout';
import { useForm, usePage } from '@inertiajs/react';

const Edit = ({ category }) => {
    const { data, setData, put, processing, errors } = useForm({
        name: category.name,
    });
      const {auth} = usePage().props;

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('admin.categories.update', category.id));
    };

    return (
       <AdminLayout auth={auth}>
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Edit Category</h1>

            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700" htmlFor="name">
                        Category Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        className="mt-1 p-2 w-full border border-gray-300 rounded"
                    />
                    {errors.name && <span className="text-red-500 text-sm">{errors.name}</span>}
                </div>

                <button
                    type="submit"
                    className="bg-blue-500 text-white py-2 px-4 rounded"
                    disabled={processing}
                >
                    {processing ? 'Saving...' : 'Save Changes'}
                </button>
            </form>
        </div>
         </AdminLayout>
    );
};

export default Edit;
