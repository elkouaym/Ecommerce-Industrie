<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Stock extends Model
{
    use HasFactory;
    
    protected $fillable = ['product_id', 'quantity'];

    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    // ✅ Check if stock is available
    public function isAvailable()
    {
        return $this->quantity > 0;
    }
    public function hasEnoughStock($quantity)
    {
        return $this->quantity >= $quantity;
    }
    
    // ✅ Method to decrease stock
    public function decreaseStock($quantity)
    {
        if ($this->hasEnoughStock($quantity)) {
            $this->quantity -= $quantity;
            $this->save();
            return true;
        }
        return false;
    }

}
