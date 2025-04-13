import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Heart } from "lucide-react";
import { addToWishlist, removeFromWishlist } from "../features/wishlist/wishSlice";

const WishlistComponent = ({ product }) => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.rw?.wishlist || []); // Access wishlist safely
  const wishCount = wishlist.length; // Count of items in wishlist

  const handleAddToWishlist = () => {
    dispatch(addToWishlist(product)); // Dispatch to add item to wishlist
  };

  const handleRemoveFromWishlist = () => {
    dispatch(removeFromWishlist(product)); // Dispatch to remove item from wishlist
  };

  return (
    <div>
      <div className="flex items-center space-x-4">
        <button className="flex items-center space-x-2" onClick={handleAddToWishlist}>
          <Heart className="w-6 h-6" />
          <span>Wishlist : ({wishCount})</span>
        </button>

        {wishlist.find((item) => item.id === product.id) && (
          <button className="bg-red-600 text-white" onClick={handleRemoveFromWishlist}>
            Remove from Wishlist
          </button>
        )}
      </div>
    </div>
  );
};

export default WishlistComponent;
