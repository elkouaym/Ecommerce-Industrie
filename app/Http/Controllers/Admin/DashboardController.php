<?php

namespace App\Http\Controllers\Admin;

use App\Models\User;
use Inertia\Inertia;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;

class DashboardController extends Controller
{
    public function index()
    {
        $recentOrders = Order::latest()->limit(10)->get();

        $totalRevenue = Order::whereIn('status', ['paid', 'shipped', 'delivered'])->sum('total_price');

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
            ->limit(10)
            ->get();

        // Growth calculations
        $now = Carbon::now();
        $thisMonth = [$now->copy()->startOfMonth(), $now->copy()->endOfMonth()];
        $lastMonth = [$now->copy()->subMonth()->startOfMonth(), $now->copy()->subMonth()->endOfMonth()];

        $ordersThisMonth = Order::whereBetween('created_at', $thisMonth)->count();
        $ordersLastMonth = Order::whereBetween('created_at', $lastMonth)->count();
        $orderGrowth = $this->calculateGrowth($ordersThisMonth, $ordersLastMonth);

        $productsThisMonth = Product::whereBetween('created_at', $thisMonth)->count();
        $productsLastMonth = Product::whereBetween('created_at', $lastMonth)->count();
        $productGrowth = $this->calculateGrowth($productsThisMonth, $productsLastMonth);

        $customersThisMonth = User::whereBetween('created_at', $thisMonth)->count();
        $customersLastMonth = User::whereBetween('created_at', $lastMonth)->count();
        $customerGrowth = $this->calculateGrowth($customersThisMonth, $customersLastMonth);

        $revenueThisMonth = Order::whereIn('status', [ 'shipped', 'delivered'])->whereBetween('created_at', $thisMonth)->sum('total_price');
        $revenueLastMonth = Order::whereIn('status', [ 'shipped', 'delivered'])->whereBetween('created_at', $lastMonth)->sum('total_price');
        $revenueGrowth = $this->calculateGrowth($revenueThisMonth, $revenueLastMonth);

        return Inertia::render('Admin/Dashboard', [
            'ordersCount' => $ordersThisMonth,
            'productCount' => $productsThisMonth,
            'customCount' => $customersThisMonth,
            'recentOrders' => $recentOrders,
            'totalRevenue' => $revenueThisMonth,
            'topCustomers' => $topCustomers,
            'orderGrowth' => $orderGrowth,
            'productGrowth' => $productGrowth,
            'customerGrowth' => $customerGrowth,
            'revenueGrowth' => $revenueGrowth,
            'monthlySales' => $this->getMonthlySales(),
            'dailyOrders' => $this->getDailyOrders(),
        ]);
    }

    private function calculateGrowth($current, $previous)
    {
        if ($previous == 0) {
            return $current > 0 ? 100 : 0;
        }

        return round((($current - $previous) / $previous) * 100, 2);
    }
    private function getMonthlySales()
    {
        return Order::whereIn('status', ['shipped', 'delivered']) 
            ->whereYear('created_at', now()->year)
            ->selectRaw('MONTH(created_at) as month, SUM(total_price) as total')
            ->groupBy('month')
            ->orderBy('month')
            ->get()
            ->mapWithKeys(function ($item) {
                return [Carbon::create()->month($item->month)->format('M') => round($item->total, 2)];
            });
    }
    private function getDailyOrders()
    {
        $labels = [];
        $data = [];

        for ($i = 6; $i >= 0; $i--) {
            $date = Carbon::now()->subDays($i);
            $labels[] = $date->format('D');
            $data[] = Order::whereDate('created_at', $date)->count();
        }

        return [
            'labels' => $labels,
            'data' => $data
        ];
    }

}
