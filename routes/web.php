<?php

use Inertia\Inertia;
use App\Models\Product;
use App\Models\Category;
use Illuminate\Support\Facades\Route;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Request;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\User\CartController;
use App\Http\Controllers\Admin\TaskController;
use App\Http\Controllers\Admin\OrderController;
use App\Http\Controllers\Admin\StockController;
use App\Http\Controllers\Admin\ReportController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\Admin\CustomerController;
use App\Http\Controllers\User\OrderUserController;
use App\Http\Controllers\Admin\AdminUserController;
use App\Http\Controllers\User\ProductController as UserProductController;



Route::get('/', [UserProductController::class, 'index'])->name('dashboard');

Route::get('/products', [UserProductController::class, 'index'])->name('productsliste');

Route::get('/products/{id}', [UserProductController::class, 'show'])->name('products.show');

Route::get('/contact', function(){
    return Inertia::render('Contact');
} )->name('contact');
Route::get('/legal/{page}', function (string $page) {
    return Inertia::render('Legal/Show', ['page' => $page]);
})->whereIn('page', ['privacy', 'terms', 'refund', 'cookies', 'legal'])->name('legal');

Route::get('/about', function(){
    return Inertia::render('About');
} )->name('about');



Route::middleware(['auth'])->get('/wishes', function () {
    return Inertia::render('WishlistPage');
    // return 'hi from wishliste';
})->middleware(['auth', 'verified'])->name('wishes');

Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    Route::get('/checkout', [CheckoutController::class, 'show'])->name('checkout.show');

    Route::post('/checkout', [CheckoutController::class, 'process'])->name('checkout.process');


    Route::post('/products/{product}/reviews', [ReviewController::class, 'store'])->name('reviews.store');
    Route::put('/reviews/{review}', [ReviewController::class, 'update'])->name('reviews.update');
    Route::delete('/reviews/{review}', [ReviewController::class, 'destroy'])->name('reviews.destroy');

});

Route::middleware(['auth'])->get('/orders', [OrderUserController::class, 'index'])->name('orders.index');



Route::prefix('admin')->middleware(['auth:admin'])->name('admin.')->group(function () {
    Route::middleware('check.admin.role:super_admin')->group(function () {
        Route::get('users', [AdminUserController::class, 'index'])->name('users.index');
        Route::put('users/{admin}/update-roles', [AdminUserController::class, 'updateRoles'])->name('users.updateRoles');
        Route::get('users/{admin}/edit', [AdminUserController::class, 'edit'])->name('users.edit');
        Route::delete('users/{admin}', [AdminUserController::class, 'destroy'])->name('users.destroy');
        Route::get('/reports', [ReportController::class, 'index'])->name('reports.index');
    });

    Route::middleware('check.admin.role:super_admin,manager')->group(function () {
    Route::resource('products', ProductController::class);
    Route::resource('categories', CategoryController::class);
    Route::resource('tasks', TaskController::class);
    Route::get('/reviews', [ReviewController::class, 'index'])->name('reviews.index');
    Route::delete('/reviews/{review}', [ReviewController::class, 'destroy'])->name('reviews.destroy');
});
    
    
    // Accès réservé au Inventory
    Route::middleware('check.admin.role:super_admin,inventory')->group(function () {
        Route::get('stock', [StockController::class, 'index'])->name('stock.index');
        Route::put('stock/{product}', [StockController::class, 'update'])->name('stock.update');
    });
    

    
Route::middleware('check.admin.role:super_admin,sales')->group(function () {
    Route::get('orders', [OrderController::class, 'index'])->name('orders.index');
    Route::post('orders/{orderId}/update-status', [OrderController::class, 'updateStatus'])->name('orders.updateStatus');
    Route::get('/customers', [CustomerController::class, 'index'])->name('customers.index');
    Route::get('/customers/{id}', [CustomerController::class, 'show'])->name('customers.show');
});
    

    
});


require __DIR__.'/admin-auth.php';
require __DIR__.'/auth.php';
