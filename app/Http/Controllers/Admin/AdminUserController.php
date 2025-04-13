<?php

namespace App\Http\Controllers\Admin;

use App\Models\Role;
use Inertia\Inertia;
use App\Models\Admin;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class AdminUserController extends Controller
{
    public function index()
    {
        $admins = Admin::with('roles')->get();
        $roles = Role::all(); // Get all available roles

        // Return the data via Inertia
        return Inertia::render('Admin/Users/Index', [
            'admins' => $admins,
            'roles' => $roles,
        ]);
    }
    
     // Update the roles of an admin user
     public function updateRoles(Request $request, $adminId)
     {
         $request->validate([
            'name' => 'required|string|max:255', // Validate name
        'email' => 'required|email|max:255', // Validate email
             'roles' => 'required|array',
             'roles.*' => 'exists:roles,id', // Ensure the role IDs are valid
         ]);
 
         $admin = Admin::findOrFail($adminId);
             // Update the admin details (name and email)
            $admin->name = $request->name;
            $admin->email = $request->email;
            $admin->save(); // Save the admin data
         $admin->roles()->sync($request->roles); // Sync the selected roles
 
         return redirect()->route('admin.users.index')->with('success', 'Roles updated successfully.');
     }

     public function edit($adminId)
     {
         $admin = Admin::with('roles')->findOrFail($adminId);
         $roles = Role::all(); // Get all available roles
 
         return Inertia::render('Admin/Users/Edit', [
             'admin' => $admin,
             'roles' => $roles,
         ]);
     }
 
     // Destroy (delete) an admin user
     public function destroy($adminId)
     {
         $admin = Admin::findOrFail($adminId);
         $admin->delete(); // Delete the admin user
 
         return redirect()->route('admin.users.index')->with('success', 'Admin user deleted successfully.');
     }
}
