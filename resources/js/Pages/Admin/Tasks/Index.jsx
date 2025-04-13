import React, { useState } from 'react';
import { Inertia } from '@inertiajs/inertia';
import { Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import TaskCalendar from '@/Components/TaskCalendar';
import { toast, ToastContainer } from 'react-toastify';



const Index = ({ tasks, auth }) => {
  const [loadingTasks, setLoadingTasks] = useState({});

  // const handleDelete = (taskId) => {
  //   if (confirm('Are you sure you want to delete this task?')) {
  //     setLoadingTasks((prev) => ({ ...prev, [taskId]: true }));
  //     Inertia.delete(route('admin.tasks.destroy', taskId), {
  //       onSuccess: () => setLoadingTasks((prev) => ({ ...prev, [taskId]: false })),
  //     });
  //   }
  // };

  const { delete: destroy, processing } = useForm();

const handleDelete = (taskId) => {
  if (confirm('Are you sure you want to delete this task?')) {
    destroy(route('admin.tasks.destroy', taskId), {
      onSuccess: () => {
        // alert('Task deleted successfully');
        toast.success("Task deleted successfully.");
      },
      onError: () => {
        toast.error("Something went wrong.");
      }
    });
  }
};

  const getStatusClass = (status) => {
    switch (status) {
      case 'To Do':
        return 'bg-gray-500 text-white';
      case 'In Progress':
        return 'bg-blue-500 text-white';
      case 'Completed':
        return 'bg-green-500 text-white';
      default:
        return 'bg-gray-300 text-black';
    }
  };

  return (
    <AdminLayout auth={auth}>
      <div className="p-6 bg-white shadow-md rounded-lg">
<ToastContainer />  
        <h2 className="text-2xl font-bold mb-4">Manage Tasks</h2>

        <Link
          href={route('admin.tasks.create')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition duration-200 inline-block mb-4"
        >
          + Add New Task
        </Link>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse border mt-4 shadow-sm">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-3 text-left">#</th>
                <th className="border p-3 text-left">Title</th>
                <th className="border p-3 text-left">Status</th>
                <th className="border p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task, index) => (
                <tr key={task.id} className="border">
                  <td className="border p-3">{index + 1}</td>
                  <td className="border p-3">{task.title}</td>
                  <td className="border p-3">
                    <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusClass(task.status)}`}>
                      {task.status}
                    </span>
                  </td>
                  <td className="border p-3 flex space-x-2">
                    <Link
                      href={route('admin.tasks.edit', task.id)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-1 px-3 rounded transition duration-200"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="bg-red-500 hover:bg-red-600 text-white font-semibold py-1 px-3 rounded transition duration-200"
                      disabled={loadingTasks[task.id]}
                    >
                      {loadingTasks[task.id] ? 'Deleting...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Task Calendar Component */}
        <TaskCalendar tasks={tasks} />
      </div>
    </AdminLayout>
  );
};

export default Index;
