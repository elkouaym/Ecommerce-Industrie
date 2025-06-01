import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { 
  CheckCircle, 
  Clock, 
  Calendar, 
  ArrowLeft, 
  Save,
  Trash2, 
  AlertTriangle
} from 'lucide-react';

const Edit = ({ task }) => {
  const { data, setData, put, processing, errors } = useForm({
    title: task.title || '',
    description: task.description || '',
    status: task.status || 'To Do',
    due_date: task.due_date || '',
    priority: task.priority || 'Medium',
  });

  const { auth } = usePage().props;

  const handleSubmit = (e) => {
    e.preventDefault();
    put(route('admin.tasks.update', task.id));
  };

  const getStatusInfo = (status) => {
    switch (status) {
      case 'To Do':
        return { 
          class: 'bg-gray-100 border-gray-300 text-gray-800',
          icon: <Clock className="w-5 h-5" />
        };
      case 'In Progress':
        return { 
          class: 'bg-blue-100 border-blue-300 text-blue-800',
          icon: <AlertTriangle className="w-5 h-5" />
        };
      case 'Completed':
        return { 
          class: 'bg-green-100 border-green-300 text-green-800',
          icon: <CheckCircle className="w-5 h-5" />
        };
      default:
        return { 
          class: 'bg-gray-100 border-gray-300 text-gray-800',
          icon: <Clock className="w-5 h-5" />
        };
    }
  };

  const statusInfo = getStatusInfo(data.status);

  return (
    <AdminLayout auth={auth}>
        <Head title="Edit Task" />
      <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back button */}
        <div className="mb-8">
          <Link
            href={route('admin.tasks.index')}
            className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Tasks
          </Link>
        </div>

        {/* Header */}
        <div className="bg-white shadow-sm rounded-lg overflow-hidden mb-6">
          <div className="border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold text-gray-900">Edit Task</h1>
              <div className={`flex items-center py-1 px-3 rounded-full border ${statusInfo.class}`}>
                {statusInfo.icon}
                <span className="ml-2 text-sm font-medium">{data.status}</span>
              </div>
            </div>
          </div>
        
          {/* Form */}
          <div className="px-6 py-4 space-y-6 bg-gray-50">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="title">
                Task Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={data.title}
                onChange={(e) => setData('title', e.target.value)}
                className={`block w-full px-4 py-3 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm border ${
                  errors.title ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Enter task title"
              />
              {errors.title && (
                <p className="mt-2 text-sm text-red-600 flex items-center">
                  <AlertTriangle className="w-4 h-4 mr-1" />
                  {errors.title}
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="description">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={data.description}
                onChange={(e) => setData('description', e.target.value)}
                rows="4"
                className={`block w-full px-4 py-3 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm border ${
                  errors.description ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Add details about this task"
              />
              {errors.description && (
                <p className="mt-2 text-sm text-red-600 flex items-center">
                  <AlertTriangle className="w-4 h-4 mr-1" />
                  {errors.description}
                </p>
              )}
            </div>

            {/* Two columns for status and priority */}
            <div className="md:grid-cols-2 gap-6">
              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="status">
                  Status
                </label>
                <div className="relative">
                  <select
                    id="status"
                    name="status"
                    value={data.status}
                    onChange={(e) => setData('status', e.target.value)}
                    className="block w-full rounded-md border-gray-300 py-3 pl-3 pr-10 text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm appearance-none border shadow-sm"
                  >
                    <option value="To Do">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>

            
            </div>

            {/* Due Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="due_date">
                Due Date
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Calendar className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="date"
                  id="due_date"
                  name="due_date"
                  value={data.due_date}
                  onChange={(e) => setData('due_date', e.target.value)}
                  className={`block w-full pl-10 pr-3 py-3 sm:text-sm rounded-md shadow-sm border focus:ring-indigo-500 focus:border-indigo-500 ${
                    errors.due_date ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
              </div>
              {errors.due_date && (
                <p className="mt-2 text-sm text-red-600 flex items-center">
                  <AlertTriangle className="w-4 h-4 mr-1" />
                  {errors.due_date}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-6">
          <button
            type="button"
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <Trash2 className="w-4 h-4 mr-2 text-red-500" />
            Delete Task
          </button>
          
          <div className="flex space-x-3">
            <Link
              href={route('admin.tasks.index')}
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Cancel
            </Link>
            <button
              onClick={handleSubmit}
              type="submit"
              className="inline-flex items-center px-6 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              disabled={processing}
            >
              <Save className="w-4 h-4 mr-2" />
              {processing ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Edit;