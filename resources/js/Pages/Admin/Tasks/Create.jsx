// resources/js/Pages/Admin/Tasks/Create.jsx
import React, { useState } from 'react';
import { Inertia } from '@inertiajs/inertia';
import { useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

const Create = ({auth}) => {
  const { data, setData, post, errors } = useForm({
    title: '',
    description: '',
    status: 'To Do',
    due_date: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route('admin.tasks.store'), {
      onSuccess: () => alert('Task created successfully'),
    });
  };

  return (
    <AdminLayout auth={auth}>
    <div className="p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Create New Task</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700" htmlFor="title">
            Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={data.title}
            onChange={(e) => setData('title', e.target.value)}
            className="w-full p-2 border rounded"
          />
          {errors.title && <div className="text-red-500">{errors.title}</div>}
        </div>

        <div className="mb-4">
          <label className="block text-gray-700" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={data.description}
            onChange={(e) => setData('description', e.target.value)}
            className="w-full p-2 border rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700" htmlFor="status">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={data.status}
            onChange={(e) => setData('status', e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700" htmlFor="due_date">
            Due Date
          </label>
          <input
            type="date"
            id="due_date"
            name="due_date"
            value={data.due_date}
            onChange={(e) => setData('due_date', e.target.value)}
            className="w-full p-2 border rounded"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded"
        >
          Save Task
        </button>
      </form>
    </div>
    </AdminLayout>
  );
};

export default Create;
