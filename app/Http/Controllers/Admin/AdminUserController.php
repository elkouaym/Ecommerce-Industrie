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
        $roles = Role::all(); 

        return Inertia::render('Admin/Users/Index', [
            'admins' => $admins,
            'roles' => $roles,
        ]);
    }
    
     public function updateRoles(Request $request, $adminId)
     {
         $request->validate([
            'name' => 'required|string|max:255', 
        'email' => 'required|email|max:255', 
             'roles' => 'required|array',
             'roles.*' => 'exists:roles,id',  
         ]);
 
         $admin = Admin::findOrFail($adminId);
            $admin->name = $request->name;
            $admin->email = $request->email;
            $admin->save(); 
         $admin->roles()->sync($request->roles); 
 
         return redirect()->route('admin.users.index')->with('success', 'Roles updated successfully.');
     }

     public function edit($adminId)
     {
         $admin = Admin::with('roles')->findOrFail($adminId);
         $roles = Role::all(); 
 
         return Inertia::render('Admin/Users/Edit', [
             'admin' => $admin,
             'roles' => $roles,
         ]);
     }
 
     public function destroy($adminId)
     {
         $admin = Admin::findOrFail($adminId);
         $admin->delete(); 
         return redirect()->route('admin.users.index')->with('success', 'Admin user deleted successfully.');
     }
}
