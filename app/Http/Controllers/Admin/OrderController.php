<?php

namespace App\Http\Controllers\Admin;

use Inertia\Inertia;
use App\Models\Order;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class OrderController extends Controller
{
    public function index()
    {
        // Get all orders with their related order items and product details
        $orders = Order::with('orderItems.product')
            ->latest() // Get the latest orders first
            ->get();

        return Inertia::render('Admin/Orders', [
            'orders' => $orders,
        ]);
    }
    
    public function updateStatus(Request $request, $orderId)
    {
        $order = Order::findOrFail($orderId);

        // Validate the status
        $validated = $request->validate([
            'status' => ['required', 'in:pending,shipped,delivered,cancelled'],
        ]);

        // Update the order status
        $order->status = $validated['status'];
        $order->save();

        return redirect()->route('admin.orders.index')->with('success', 'Order status updated successfully.');
    }
}
