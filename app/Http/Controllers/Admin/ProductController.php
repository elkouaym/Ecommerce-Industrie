<?php

namespace App\Http\Controllers\Admin;

use Inertia\Inertia;
use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Controller;
use App\Http\Requests\ProductRequest;

class ProductController extends Controller
{
    // Display a list of products for admin
    public function index()
    {
        $products = Product::with('categories')->orderBy('created_at', 'desc')->get();
        return Inertia::render('Admin/ProductIndex', ['products' => $products]);
    }
    // Show the form to create a new product
    public function create()
    {
        $categories = Category::all(); // Get all categories
        return Inertia::render('Admin/CreateProduct', ['categories' => $categories]);
    }
        // Store the newly created product
        public function store(Request $request)
        {
            $data = $request->validate([
                'name' => 'required|string|max:255',
                'description' => 'required|string',
                'price' => 'required|numeric',
                'image' => 'required|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
                'category_ids' => 'required|array',
            ]);
            
    
            if ($request->hasFile('image')) {
                $data['image'] = $request->file('image')->store('products', 'public');
            }
    
            // Create the product
            $product = Product::create($data);
            
            // Attach categories to the product
            $product->categories()->sync($request->category_ids);
    
            return redirect()->route('admin.products.index')->with('success', 'Product created successfully.');
        }
         // Show the form to edit an existing product
    public function edit(Product $product)
    {
        $categories = Category::all();
        $selectedCategories = $product->categories->pluck('id')->toArray(); // Get selected categories
        return Inertia::render('Admin/EditProduct', [
            'product' => $product,
            'categories' => $categories,
            // 'selectedCategories' => $selectedCategories,
        ]);
    }

    public function update(ProductRequest $request, Product $product)
    {
        try {
            // Validate the request
            $data = $request->validated();
    
            // If an image is uploaded, store it; otherwise, keep the existing image
            if ($request->hasFile('image')) {
                $data['image'] = $request->file('image')->store('products', 'public');
            } else {
                // Keep the old image if no new image is uploaded
                $data['image'] = $product->image;
            }
    
            // Update the product
            $product->update($data);
    
            // Sync the categories (many-to-many relationship)
            $product->categories()->sync($request->category_ids ?? []);
    
            return redirect()->route('admin.products.index')->with('success', 'Product updated successfully.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Something went wrong: ' . $e->getMessage()]);
        }
    }
    
    

    // Delete a product
    public function destroy(Product $product)
    {
        $product->delete();
        return redirect()->route('admin.products.index')->with('success', 'Product deleted successfully.');
    }
}
