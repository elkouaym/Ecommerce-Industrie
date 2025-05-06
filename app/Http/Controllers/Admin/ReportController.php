<?php

namespace App\Http\Controllers\Admin;

use Inertia\Inertia;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;

class ReportController extends Controller
{

public function index(Request $request)
{
    $month = $request->input('month');
    $year = $request->input('year');

    $totalSales = Order::whereIn('status', ['paid', 'shipped', 'delivered'])->count();
    $totalRevenue = Order::whereIn('status', ['paid', 'shipped', 'delivered'])->sum('total_price');

    $monthlyRevenue = Order::selectRaw('MONTH(created_at) as month, SUM(total_price) as total')
        ->whereIn('status', ['paid', 'shipped', 'delivered'])
        ->when($month, fn($query) => $query->whereMonth('created_at', $month))
        ->when($year, fn($query) => $query->whereYear('created_at', $year))
        ->groupBy('month')
        ->orderBy('month')
        ->get();

    $bestSellingProducts = OrderItem::join('products', 'order_items.product_id', '=', 'products.id')
        ->join('orders', 'order_items.order_id', '=', 'orders.id')
        ->whereIn('orders.status', ['paid', 'shipped', 'delivered'])
        ->select(
            'products.name',
            DB::raw('SUM(order_items.quantity) as sales_count'),
            DB::raw('SUM(order_items.price * order_items.quantity) as total_revenue')
        )
        ->groupBy('products.id', 'products.name')
        ->orderByDesc('total_revenue')
        ->limit(10)
        ->get();

    $topCustomers = Order::whereIn('status', ['paid', 'shipped', 'delivered'])
        ->join('users', 'orders.user_id', '=', 'users.id')
        ->select(
            'users.name',
            'users.email',
            DB::raw('COUNT(orders.id) as order_count'),
            DB::raw('SUM(orders.total_price) as total_spent')
        )
        ->groupBy('users.id', 'users.name', 'users.email')
        ->orderByDesc('total_spent')
        ->limit(5)
        ->get();

    $recentOrders = Order::orderBy('created_at', 'desc')->limit(10)->get();

    return Inertia::render('Admin/Reports', [
        'totalSales' => $totalSales,
        'totalRevenue' => $totalRevenue,
        'monthlyRevenue' => $monthlyRevenue,
        'bestSellingProducts' => $bestSellingProducts,
        'topCustomers' => $topCustomers,
        'recentOrders' => $recentOrders
    ]);
}

}
