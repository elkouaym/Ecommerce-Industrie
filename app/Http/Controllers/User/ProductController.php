<?php

namespace App\Http\Controllers\User;

use Inertia\Inertia;
use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class ProductController extends Controller
{
    // public function index()
    // {
    //     // Fetch products from the database
    //     $products = Product::with('categories')->get();
    //     $categories = Category::all();
    //     // Return products to React via Inertia
    //     return Inertia::render('Dashboard', [
    //         'products' => $products,
    //         'categories' => $categories,
    //     ]);
    // }

    
    public function index(Request $request)
{
    // Fetch top 20 products for the Dashboard (Best Sellers or Featured)
    $topProducts = Product::with('categories')
        // ->orderBy('sales_count', 'desc') // Assuming you have a sales_count field
        ->limit(12) // Limit to 20 top-selling products
        ->get()
        ->map(function ($product) {
            $averageRating = $product->reviews()->avg('rating');
            $product->average_rating = $averageRating ?: 0;
            $product->in_stock = $product->isAvailable();
            return $product;
        });

    // Fetch all products for the Products List page with pagination
    $products = Product::with('categories')
        ->paginate(50) // Paginate results to 20 per page
        ->map(function ($product) {
            $averageRating = $product->reviews()->avg('rating');
            $product->average_rating = $averageRating ?: 0;
            $product->in_stock = $product->isAvailable();
            return $product;
        });

    // Fetch all categories (if needed for filtering in the products list)
    $categories = Category::all();

    // Check if we are on the Products List page or Dashboard
    if ($request->routeIs('productsliste')) {
        // If it's the Products List page, pass all products with pagination
        return Inertia::render('ProductsListe', [
            'products' => $products,
            'categories' => $categories,
        ]);
    }

    // Otherwise, render Dashboard page with top products
    return Inertia::render('Dashboard', [
        'topProducts' => $topProducts, // Best sellers
        'categories' => $categories,
    ]);
}


    public function show($id)
    {
        $product = Product::findOrFail($id);
        $reviews = $product->reviews()->with('user')->get();
        $avgRating = $product->avgRating();
        return Inertia::render('ProductDetailsPage', [
            'product' => $product,
            'reviews' => $reviews,
            'avgRating' => $avgRating,
            'in_stock' => $product->stock && $product->stock->quantity > 0,
        ]);
    }
}
