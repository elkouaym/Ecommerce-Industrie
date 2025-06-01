import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import TaskCalendar from '@/Components/TaskCalendar';
import { toast, ToastContainer } from 'react-toastify';
import { 
  CheckCircle, 
  Clock, 
  Calendar, 
  Plus, 
  Trash2, 
  Edit2, 
  AlertCircle,
  List,
  BarChart2,
  Grid
} from 'lucide-react';

const Index = ({ tasks, auth }) => {
  const [loadingTasks, setLoadingTasks] = useState({});
  const [viewMode, setViewMode] = useState('table'); // 'table', 'calendar', 'kanban'
  const { delete: destroy, processing } = useForm();

  // Stats calculations
  const totalTasks = tasks.length;
  const todoTasks = tasks.filter(task => task.status === 'To Do').length;
  const inProgressTasks = tasks.filter(task => task.status === 'In Progress').length;
  const completedTasks = tasks.filter(task => task.status === 'Completed').length;

  const handleDelete = (taskId) => {
    const updatedLoadingTasks = { ...loadingTasks, [taskId]: true };
    setLoadingTasks(updatedLoadingTasks);
    
    if (confirm('Are you sure you want to delete this task?')) {
      destroy(route('admin.tasks.destroy', taskId), {
        onSuccess: () => {
          toast.success("Task deleted successfully");
          setLoadingTasks({ ...updatedLoadingTasks, [taskId]: false });
        },
        onError: () => {
          toast.error("Something went wrong");
          setLoadingTasks({ ...updatedLoadingTasks, [taskId]: false });
        }
      });
    } else {
      setLoadingTasks({ ...updatedLoadingTasks, [taskId]: false });
    }
  };

  const getStatusInfo = (status) => {
    switch (status) {
      case 'To Do':
        return { 
          class: 'bg-gray-100 text-gray-800 border-gray-300',
          icon: <Clock className="w-4 h-4 mr-1" />
        };
      case 'In Progress':
        return { 
          class: 'bg-blue-100 text-blue-800 border-blue-300',
          icon: <BarChart2 className="w-4 h-4 mr-1" />
        };
      case 'Completed':
        return { 
          class: 'bg-green-100 text-green-800 border-green-300',
          icon: <CheckCircle className="w-4 h-4 mr-1" />
        };
      default:
        return { 
          class: 'bg-gray-100 text-gray-800 border-gray-300',
          icon: <AlertCircle className="w-4 h-4 mr-1" />
        };
    }
  };

  // Kanban board view
  const KanbanView = () => {
    const columns = ['To Do', 'In Progress', 'Completed'];
    
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {columns.map(column => {
          const columnTasks = tasks.filter(task => task.status === column);
          const statusInfo = getStatusInfo(column);
          
          return (
            <div key={column} className="bg-gray-50 rounded-lg shadow p-4">
              <div className="flex items-center mb-4">
                {statusInfo.icon}
                <h3 className="font-medium text-gray-900">{column}</h3>
                <span className="ml-2 bg-white text-gray-700 text-xs font-medium px-2 py-0.5 rounded-full">
                  {columnTasks.length}
                </span>
              </div>
              
              <div className="space-y-3">
                {columnTasks.map(task => (
                  <div 
                    key={task.id} 
                    className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200"
                  >
                    <h4 className="font-medium text-gray-900 mb-2">{task.title}</h4>
                    <div className="flex justify-between items-center mt-3">
                      <div className="text-xs text-gray-500">
                        {task.due_date && (
                          <div className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {new Date(task.due_date).toLocaleDateString()}
                          </div>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        <Link
                          href={route('admin.tasks.edit', task.id)}
                          className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(task.id)}
                          className="p-1 text-red-600 hover:text-red-800 transition-colors"
                          disabled={loadingTasks[task.id]}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {columnTasks.length === 0 && (
                  <div className="bg-white p-4 rounded-lg border border-dashed border-gray-300 text-center text-gray-500 text-sm">
                    No tasks in this status
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <AdminLayout auth={auth}>
      <Head title="Task Management" />
      <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <ToastContainer position="top-right" autoClose={3000} />
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Task Management</h1>
          <Link
            href={route('admin.tasks.create')}
            className="mt-3 md:mt-0 inline-flex items-center justify-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-medium transition duration-150 ease-in-out"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add New Task
          </Link>
        </div>
        
        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="bg-indigo-100 rounded-full p-3 mr-4">
                <List className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">Total Tasks</div>
                <div className="text-2xl font-bold text-gray-900">{totalTasks}</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="bg-gray-100 rounded-full p-3 mr-4">
                <Clock className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">To Do</div>
                <div className="text-2xl font-bold text-gray-900">{todoTasks}</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 rounded-full p-3 mr-4">
                <BarChart2 className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">In Progress</div>
                <div className="text-2xl font-bold text-gray-900">{inProgressTasks}</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="bg-green-100 rounded-full p-3 mr-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">Completed</div>
                <div className="text-2xl font-bold text-gray-900">{completedTasks}</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* View toggle */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex" aria-label="View options">
              <button
                onClick={() => setViewMode('table')}
                className={`px-4 py-3 text-sm font-medium border-b-2 ${
                  viewMode === 'table'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } transition-colors duration-150 ease-in-out flex items-center`}
              >
                <List className="w-4 h-4 mr-2" />
                List View
              </button>
              <button
                onClick={() => setViewMode('kanban')}
                className={`px-4 py-3 text-sm font-medium border-b-2 ${
                  viewMode === 'kanban'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } transition-colors duration-150 ease-in-out flex items-center`}
              >
                <Grid className="w-4 h-4 mr-2" />
                Kanban Board
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`px-4 py-3 text-sm font-medium border-b-2 ${
                  viewMode === 'calendar'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } transition-colors duration-150 ease-in-out flex items-center`}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Calendar View
              </button>
            </nav>
          </div>
          
          <div className="p-6">
            {viewMode === 'table' && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left bg-gray-50">
                      <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">#</th>
                      <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                      <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                      <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {tasks.map((task, index) => {
                      const statusInfo = getStatusInfo(task.status);
                      
                      return (
                        <tr key={task.id} className="hover:bg-gray-50 transition-colors duration-150">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{index + 1}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{task.title}</div>
                            {task.description && (
                              <div className="text-sm text-gray-500 truncate max-w-xs">{task.description}</div>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${statusInfo.class}`}>
                              {statusInfo.icon}
                              {task.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {task.due_date ? (
                              <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                                {new Date(task.due_date).toLocaleDateString()}
                              </div>
                            ) : (
                              <span className="text-gray-400">Not set</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-3">
                              <Link
                                href={route('admin.tasks.edit', task.id)}
                                className="text-indigo-600 hover:text-indigo-900 flex items-center"
                              >
                                <Edit2 className="w-4 h-4 mr-1" />
                                Edit
                              </Link>
                              <button
                                onClick={() => handleDelete(task.id)}
                                className="text-red-600 hover:text-red-900 flex items-center"
                                disabled={loadingTasks[task.id]}
                              >
                                <Trash2 className="w-4 h-4 mr-1" />
                                {loadingTasks[task.id] ? 'Deleting...' : 'Delete'}
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    
                    {tasks.length === 0 && (
                      <tr>
                        <td colSpan="5" className="px-6 py-12 text-center">
                          <div className="text-gray-500">
                            No tasks found. Create your first task!
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
            
            {viewMode === 'kanban' && <KanbanView />}
            
            {viewMode === 'calendar' && (
              <div className="bg-white">
                <TaskCalendar tasks={tasks} />
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Index;