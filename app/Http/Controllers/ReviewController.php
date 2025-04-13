<?php

namespace App\Http\Controllers;

use App\Models\Review;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ReviewController extends Controller
{

    public function index()
    {
        $reviews = Review::with('product', 'user')->orderBy('created_at' , 'desc')->get();

        return inertia('Admin/Reviews/Index', [
            'reviews' => $reviews
        ]);
    }
    public function store(Request $request, $productId)
    {
        $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string|max:500',
        ]);

        Review::create([
            'user_id' => Auth::id(),
            'product_id' => $productId,
            'rating' => $request->rating,
            'comment' => $request->comment,
        ]);

        return redirect()->back()->with('success', 'Review added successfully!');
    }

    public function update(Request $request, Review $review)
    {
        if ($review->user_id !== Auth::id()) {
            return redirect()->back()->with('error', 'Unauthorized action.');
        }

        $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string|max:500',
        ]);

        $review->update([
            'rating' => $request->rating,
            'comment' => $request->comment,
        ]);

        return redirect()->back()->with('success', 'Review updated successfully!');
    }

    public function destroy($id)
    {
        // Find the review by ID, ensure it's owned by the authenticated user
        $review = Review::findOrFail($id);

        // Check if the authenticated user is the owner of the review
        if (!auth('admin')->check() && $review->user_id !== auth()->id()) {
            return response()->json(['message' => 'You are not authorized to delete this review.'], 403);
        }

        // Proceed with deleting the review
        $review->delete();

        return response()->json(['message' => 'Review deleted successfully.']);
    }
}
