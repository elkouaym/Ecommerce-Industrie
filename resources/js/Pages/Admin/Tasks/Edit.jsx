import AdminLayout from '@/Layouts/AdminLayout';
import { useForm, usePage } from '@inertiajs/react';

const Edit = ({ task }) => {
    const { data, setData, put, processing, errors } = useForm({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'To Do',
        due_date: task.due_date || '',
    });

    const { auth } = usePage().props;

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('admin.tasks.update', task.id));
    };

    return (
        <AdminLayout auth={auth}>
            <div className="p-6 bg-white shadow-md rounded-lg">
                <h1 className="text-2xl font-bold mb-4">Edit Task</h1>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700" htmlFor="title">
                            Title
                        </label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className="mt-1 p-2 w-full border border-gray-300 rounded"
                        />
                        {errors.title && <span className="text-red-500 text-sm">{errors.title}</span>}
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700" htmlFor="description">
                            Description
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            className="mt-1 p-2 w-full border border-gray-300 rounded"
                        />
                        {errors.description && <span className="text-red-500 text-sm">{errors.description}</span>}
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700" htmlFor="status">
                            Status
                        </label>
                        <select
                            id="status"
                            name="status"
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                            className="mt-1 p-2 w-full border border-gray-300 rounded"
                        >
                            <option value="To Do">To Do</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700" htmlFor="due_date">
                            Due Date
                        </label>
                        <input
                            type="date"
                            id="due_date"
                            name="due_date"
                            value={data.due_date}
                            onChange={(e) => setData('due_date', e.target.value)}
                            className="mt-1 p-2 w-full border border-gray-300 rounded"
                        />
                        {errors.due_date && <span className="text-red-500 text-sm">{errors.due_date}</span>}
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
