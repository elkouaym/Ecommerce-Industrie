<?php

namespace App\Http\Controllers\Admin;

use App\Models\Task;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class TaskController extends Controller
{
    public function index()
    {
        $tasks = Task::all();  // Get all tasks
        return Inertia::render('Admin/Tasks/Index', [
            'tasks' => $tasks,
        ]);
    }

    // Show the form to create a new task
    public function create()
    {
        return Inertia::render('Admin/Tasks/Create');
    }

    // Store a new task
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:To Do,In Progress,Completed',
            'due_date' => 'nullable|date',
        ]);

        Task::create([
            'title' => $request->title,
            'description' => $request->description,
            'status' => $request->status,
            'due_date' => $request->due_date,
            'admin_id' => auth()->id(),
        ]);

        return redirect()->route('admin.tasks.index')->with('success', 'Task created successfully.');
    }

    // Show the form to edit a task
    public function edit(Task $task)
    {
        return Inertia::render('Admin/Tasks/Edit', [
            'task' => $task,
        ]);
    }

    // Update an existing task
    public function update(Request $request, Task $task)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:To Do,In Progress,Completed',
            'due_date' => 'nullable|date',
        ]);

        $task->update([
            'title' => $request->title,
            'description' => $request->description,
            'status' => $request->status,
            'due_date' => $request->due_date,
        ]);

        return redirect()->route('admin.tasks.index')->with('success', 'Task updated successfully.');
    }

    // Delete a task
    public function destroy(Task $task)
    {
        $task->delete();
        return redirect()->route('admin.tasks.index')->with('success', 'Task deleted successfully.');
    }
}
