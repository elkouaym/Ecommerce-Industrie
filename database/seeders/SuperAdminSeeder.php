<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\Admin;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class SuperAdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $role = Role::where('name', 'super_admin')->first();

        if (!$role) {
            $this->command->error('Role "super_admin" not found. Please run RolesSeeder first.');
            return;
        }

        // Create or update the Super Admin user
        $admin = Admin::firstOrCreate(
            ['email' => 'zouhaireddoubaji497@gmail.com'],
            [
                'name' => 'Super Admin',
                'password' => Hash::make('123456789'),
            ]
        );

        // Attach role if not already attached
        if (!$admin->roles()->where('role_id', $role->id)->exists()) {
            $admin->roles()->attach($role->id);
        }

        $this->command->info('Super admin created and role assigned.');
    
    }
}
