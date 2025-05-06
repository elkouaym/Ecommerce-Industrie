<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Task extends Model
{
    use HasFactory;
    
    protected $fillable = ['title', 'description', 'status', 'due_date', 'admin_id'];

    // Relationship: A task belongs to an admin
    public function admin()
    {
        return $this->belongsTo(Admin::class);
    }
}
