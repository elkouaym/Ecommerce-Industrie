<?php

namespace App\Http\Controllers\Admin;

use Inertia\Inertia;
use App\Models\Stock;
use App\Models\Product;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class StockController extends Controller
{
    public function index()
    {
        // Load products with stock
        $products = Product::with('stock')->get();

        // Return Inertia response with the products data
        return Inertia::render('Admin/Stock/Index', [
            'products' => $products,
        ]);
    }

    public function update(Request $request, Product $product)
    {
        // Validate the stock quantity
        $request->validate([
            'quantity' => 'required|integer|min:0',
        ]);

        // Find or create a stock record for the product
        $stock = $product->stock ?? new Stock();
        $stock->quantity = $request->input('quantity');
        $stock->product_id = $product->id;

        // Save the stock record
        $stock->save();

        // Return success message and redirect using Inertia
        return redirect()->route('admin.stock.index')->with('success', 'Stock updated successfully');
    }
}
