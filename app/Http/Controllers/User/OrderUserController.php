<?php

namespace App\Http\Controllers\User;

use Inertia\Inertia;
use App\Models\Order;
use App\Models\Product;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;

class OrderUserController extends Controller
{

    public function index()
    {
        // $orders = Order::where('user_id', Auth::id())->latest()->get();
        $orders = Order::where('user_id', Auth::id())
        ->latest()
        ->with('orderItems.product') // ✅ Eager load order items and product details
        ->get();

        return Inertia::render('Orders', [
            'orders' => $orders,
        ]);
    }

    

    
    // public function checkout(Request $request)
    // {
    //     $cartItems = $request->input('cartItems');
    
    //     if (empty($cartItems)) {
    //         return response()->json(['message' => 'No cart items found. Please add items to your cart.'], 400);
    //     }
    
    //     $user = auth()->user();
    
    //     try {
    //     // ✅ Create the order
    //     $order = Order::create([
    //         'user_id' => $user->id,
    //         'total_price' => $this->calculateTotal($cartItems),
    //         'status' => 'pending',
    //     ]);
    
    //     foreach ($cartItems as $item) {
    //         $product = Product::find($item['id']);
    
    //         if (!$product) {
    //             return response()->json(['message' => "Product not found for ID: {$item['id']}"], 404);
    //         }
    
    //         // 🚀 Check stock availability
    //         if (!$product->hasEnoughStock($item['quantity'])) {
    //             return response()->json(['message' => "Not enough stock for {$product->name}"], 400);
    //         }
    
    //         // 🚀 Reduce stock directly
    //         $product->decreaseStock($item['quantity']);
    
    //         // ✅ Add item to order
    //         OrderItem::create([
    //             'order_id' => $order->id,
    //             'product_id' => $product->id,
    //             'quantity' => $item['quantity'],
    //             'price' => $item['price'],
    //         ]);
    //     }
    
    //     return response()->json(['message' => 'Order placed successfully!'], 200);
    // } catch (\Exception $e) {
    //     return response()->json(['message' => 'Something went wrong during checkout.', 'error' => $e->getMessage()], 500);
    // }
    // }

    public function checkout(Request $request)
{
    $cartItems = $request->input('cartItems');

    if (empty($cartItems)) {
        return response()->json(['message' => 'No cart items found. Please add items to your cart.'], 400);
    }

    $user = auth()->user();

    try {
        // 🚀 **Step 1: Check stock BEFORE creating the order**
        foreach ($cartItems as $item) {
            $product = Product::find($item['id']);
            if (!$product) {
                return response()->json(['message' => "Product not found for ID: {$item['id']}"], 404);
            }

            if (!$product->hasEnoughStock($item['quantity'])) {
                return response()->json(['message' => "Not enough stock for {$product->name}."], 400);
            }
        }

        // ✅ **Step 2: Create the order AFTER stock validation**
        $order = Order::create([
            'user_id' => $user->id,
            'total_price' => $this->calculateTotal($cartItems),
            'status' => 'pending',
        ]);

        // ✅ **Step 3: Deduct stock & create order items**
        foreach ($cartItems as $item) {
            $product = Product::find($item['id']);

            // 🚀 Reduce stock
            $product->decreaseStock($item['quantity']);

            // ✅ Add item to order
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $product->id,
                'quantity' => $item['quantity'],
                'price' => $item['price'],
            ]);
        }

        return response()->json(['message' => 'Order placed successfully!'], 200);
    } catch (\Exception $e) {
        return response()->json(['message' => 'Something went wrong during checkout.', 'error' => $e->getMessage()], 500);
    }
}

    
    // Function to calculate the total price of the order
    private function calculateTotal($cartItems)
    {
        $total = 0;
        foreach ($cartItems as $item) {
            $total += $item['price'] * $item['quantity'];
        }
        return $total;
    }
}
