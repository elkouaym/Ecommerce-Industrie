<?php

namespace App\Http\Controllers\User;

use App\Models\Cart;
use Inertia\Inertia;
use App\Models\Order;
use App\Models\Product;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;

class CartController extends Controller
{
    // Show the cart items for the logged-in user
    public function index()
    {
        $cartItems = Cart::with('product')->where('user_id', Auth::id())->get();
        $total = $this->calculateTotal();
        return Inertia::render('Cart/Index', [
            'cartItems' => $cartItems,
            'total' => $total
        ]);
    }

    // Add a product to the cart
    public function addToCart(Request $request)
    {
        $validatedData = $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'nullable|integer|min:1',
        ]);

        $quantity = $validatedData['quantity'] ?? 1;

        if (!Auth::check()) {
            return redirect()->route('login')->with('error', 'You must be logged in to add items to the cart.');
        }

        $user = Auth::user();
        $product = Product::find($validatedData['product_id']);

        // Check stock availability
        if (!$product->isAvailable() || $product->stock->quantity < $quantity) {
            return redirect()->back()->with('error', 'This product is out of stock!');
        }

        // Check if the product is already in the cart
        $cartItem = Cart::where('user_id', $user->id)
                        ->where('product_id', $product->id)
                        ->first();

        if ($cartItem) {
            // Update the quantity
            $cartItem->quantity += $quantity;
            $cartItem->save();
        } else {
            Cart::create([
                'user_id' => $user->id,
                'product_id' => $product->id,
                'quantity' => $quantity
            ]);
        }

        return redirect()->back()->with('success', 'Product added to cart successfully!');
    }

    // Remove a product from the cart
    public function removeFromCart($id)
    {
        $cartItem = Cart::where('id', $id)->where('user_id', Auth::id())->firstOrFail();
        $cartItem->delete();

        return redirect()->back()->with('success', 'Product removed from cart');
    }

    // Update cart item quantity
    public function updateCart(Request $request, $id)
    {
        $validatedData = $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        $cartItem = Cart::findOrFail($id);
        $product = Product::findOrFail($cartItem->product_id);

        // Check stock availability
        if ($validatedData['quantity'] > $product->stock->quantity) {
            return redirect()->back()->with('error', 'The requested quantity exceeds available stock!');
        }

        $cartItem->update(['quantity' => $validatedData['quantity']]);

        return redirect()->back()->with('success', 'Cart updated successfully!');
    }
    // Place an order for the items in the cart
    public function placeOrder()
    {
        // Create an order
        $order = Order::create([
            'user_id' => Auth::id(),
            'total_price' => $this->calculateTotal(),
            'status' => 'pending',
        ]);

        // Add order items
        $cartItems = Cart::where('user_id', Auth::id())->get();
        foreach ($cartItems as $cartItem) {
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $cartItem->product_id,
                'quantity' => $cartItem->quantity,
                'price' => $cartItem->product->price,
            ]);
        }

        // Clear the cart after placing the order
        Cart::where('user_id', Auth::id())->delete();

        return redirect()->route('cart.placeOrder')->with('success', 'Order placed successfully');
    }

    // Helper to calculate total price
    protected function calculateTotal()
    {
        $total = 0;
        $cartItems = Cart::where('user_id', Auth::id())->get();
        foreach ($cartItems as $cartItem) {
            $total += $cartItem->product->price * $cartItem->quantity;
        }
        return $total;
    }
}