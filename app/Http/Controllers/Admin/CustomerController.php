<?php

namespace App\Http\Controllers\Admin;

use App\Models\User;
use Inertia\Inertia;
use App\Models\Order;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class CustomerController extends Controller
{
    public function index()
    {
        $customers = User::orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('Admin/Customers/Index', [
            'customers' => $customers
        ]);
    }

    // Show details of a single customer
    public function show($id)
    {
        $customer = User::findOrFail($id);  // Get customer by ID
        $orders = Order::where('user_id', $id)->orderBy('created_at', 'desc')->get();

        return Inertia::render('Admin/Customers/Show', [
            'customer' => $customer,
            'orders' => $orders,
        ]);
    }
}
