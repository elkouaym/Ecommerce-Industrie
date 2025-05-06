<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Role extends Model
{
    use HasFactory;
    
        // Add the fillable property to define which attributes can be mass-assigned
        protected $fillable = ['name'];

        // Define the many-to-many relationship with the Admin model
        public function admins()
        {
            return $this->belongsToMany(Admin::class, 'role_user');
        }
}
