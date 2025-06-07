<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Product extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'description', 'price', 'image'];

    public function categories()
    {
        return $this->belongsToMany(Category::class, 'category_product');
    }

    public function stock()
    {
        return $this->hasOne(Stock::class);
    }

    // public function isAvailable()
    // {
    //     return $this->stock && $this->stock->quantity > 0;
    // }
    public function isAvailable()
    {
        return $this->stock && $this->stock->isAvailable();
    }

    public function hasEnoughStock($quantity)
    {
        return $this->stock && $this->stock->quantity >= $quantity;
    }

    // ✅ Decrease stock safely in the Stock model
    // public function decreaseStock($quantity)
    // {
    //     if ($this->hasEnoughStock($quantity)) {
    //         // Decrease stock quantity in the Stock model
    //         return $this->stock->decreaseStock($quantity);
    //     }
    //     return false;
    // }

    public function decreaseStock($quantity)
    {
        if ($this->hasEnoughStock($quantity)) {
            // Decrease stock quantity in the Stock model
            $this->stock->quantity -= $quantity;
            $this->stock->save();
            return true;
        }
        return false;
    }

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }
    
    public function avgRating()
    {
        $avg = $this->reviews()->avg('rating');
        
        return $avg ?: 0; 
        // return $this->rating->avg('rating');
    }

}
