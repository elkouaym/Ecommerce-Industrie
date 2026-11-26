<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Order;
use App\Models\Product;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CheckoutController extends Controller
{
    public function show()
    {
        // return Inertia::render('Checkout');  // render checkout form
        $cartItems = auth()->user()->cartItems;
        return inertia('Checkout', compact('cartItems'));
    }

    // Process the checkout form
    public function process(Request $request)
    {
        // Validate the form data
        $request->validate([
            'name' => 'required|string',
            'email' => 'required|email',
            'phone' => 'required|string',
            'address' => 'required|string',
            'city' => 'required|string',
            'zip' => 'required|string',
            'cartItems' => 'required|array|min:1',
            'terms' => 'accepted',
        ]);
    
        $cartItems = $request->input('cartItems');
    
        if (empty($cartItems)) {
            return response()->json(['message' => 'Your Cart is empty.'], 400);
        }
    
        // Calculate total price
        $totalPrice = $this->calculateTotal($cartItems);
    
        // Check stock availability first
        foreach ($cartItems as $item) {
            $product = Product::find($item['id']);
            if (!$product) {
                return response()->json(['message' => "Product not found."], 404);
            }
    
            // // If not enough stock, return an error
        // Ensure that stock is available
        if (!$product->hasEnoughStock($item['quantity'])) {
            return response()->json(['message' => "Not enough stock for {$product->name}."], 400);
        }
        }
    
        try {
            DB::beginTransaction();
    
            // Create the order after stock is validated
            $order = Order::create([
                'user_id' => auth()->id(),
                'total_price' => $totalPrice,
                'status' => 'pending',
            ]);
    
            // Deduct stock and create the order item
            foreach ($cartItems as $item) {
                $product = Product::find($item['id']);
    
                // Deduct stock and create the order item
                $product->decreaseStock($item['quantity']);
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'quantity' => $item['quantity'],
                    'price' => $item['price'],
                ]);
            }
    
            DB::commit();
    
            // Clear the cart session
            // session()->forget('cart');
    
           return response()->json([
            'success' => true,
            'message' => 'Order placed successfully!'
        ]);
    
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => 'Failed to place order.', 'error' => $e->getMessage()], 500);
        }
    }
    

    // Helper function to calculate the total price of cart items
    private function calculateTotal($cartItems)
    {
        return array_reduce($cartItems, function ($sum, $item) {
            return $sum + ($item['price'] * $item['quantity']);
        }, 0);
    }
}
