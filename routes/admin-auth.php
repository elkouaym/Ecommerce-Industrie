<?php

use App\Models\User;
use Inertia\Inertia;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\Auth\LoginController;
use App\Http\Controllers\Admin\Auth\RegisteredUserController;

Route::prefix('admin')->middleware('guest:admin')->group(function () {
    Route::get('register', [RegisteredUserController::class, 'create'])->name('admin.register');
    Route::post('register', [RegisteredUserController::class, 'store']);

    Route::get('login', [LoginController::class, 'create'])->name('admin.login');
    Route::post('login', [LoginController::class, 'store']);

});

Route::prefix('admin')->middleware('auth:admin')->group(function () {
    // admin.dashboard
    // Route::get('dashboard', function () {
    //     $recentOrders = Order::orderBy('created_at', 'desc')->limit(10)->get();
    //     $totalRevenue = Order::whereIn('status', ['paid', 'shipped', 'delivered'])->sum('total_price');
    //     $topCustomers = Order::whereIn('status', ['paid', 'shipped', 'delivered'])
    //     ->join('users', 'orders.user_id', '=', 'users.id')
    //     ->select(
    //         'users.name',
    //         'users.email',
    //         DB::raw('COUNT(orders.id) as order_count'),
    //         DB::raw('SUM(orders.total_price) as total_spent')
    //     )
    //     ->groupBy('users.id', 'users.name', 'users.email')
    //     ->orderByDesc('total_spent')
    //     ->limit(10)
    //     ->get();
    //     return Inertia::render('Admin/Dashboard',[
    //         'ordersCount' => Order::count(),
    //         'productCount' => Product::count(),
    //         'customCount' => User::count(),
    //         'recentOrders' => $recentOrders,
    //         'totalRevenue' => $totalRevenue,
    //         'topCustomers' => $topCustomers,
    //     ]);
    // })->name('admin.dashboard');
    Route::get('dashboard', [DashboardController::class, 'index'])->name('admin.dashboard');
    
    Route::post('logout', [LoginController::class, 'destroy'])
                ->name('admin.logout');
});
