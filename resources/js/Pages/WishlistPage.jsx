import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Head, Link } from '@inertiajs/react';
import { X, Eye } from 'lucide-react';
import { clearWishlist, removeFromWishlist } from '@/features/wishlist/wishSlice';
import { decrementWishCount, resetWishCount } from '@/features/wishlist/wishCounterSlice';
import Authenticated from '@/Layouts/AuthenticatedLayout';
import { toast, ToastContainer } from 'react-toastify';

const WishlistPage = ({ auth }) => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.rw.wishlist);

  const handleRemoveFromWishlist = (product) => {
    dispatch(removeFromWishlist(product));
    dispatch(decrementWishCount());
  };

  const handleClearWishlist = () => {
    dispatch(clearWishlist());
    dispatch(resetWishCount());
    toast.warn("Wishlist cleared!");
  };

  return (
    <Authenticated user={auth.user}>
      <Head title='Wishlist' />
      <ToastContainer />
      <div className="container my-5 vh-100">
        <h1 className="text-center fw-bold mb-4 mt-32">Your Wishlist</h1>
      <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                <li className="breadcrumb-item"><a href="/">Home</a></li>
                <li className="breadcrumb-item active" aria-current="page">WishListe</li>
                </ol>
            </nav>

        {wishlist.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle text-center">
              <thead className="table-dark">
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Price (DH)</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {wishlist.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <img
                        src={`/storage/${product.image}`}
                        alt={product.name}
                        style={{ width: '80px', height: 'auto' }}
                        className="rounded"
                      />
                    </td>
                    <td className="fw-bold">{product.name}</td>
                    <td className="text-success fw-semibold">{product.price}</td>
                    <td>
                      <button
                        className="btn btn-outline-danger me-2"
                        onClick={() => handleRemoveFromWishlist(product)}
                      >
                        <X size={18} />
                      </button>
                      <Link href={`/products/${product.id}`} className="btn btn-outline-dark">
                        <Eye size={18} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-muted">Your wishlist is empty!</p>
        )}

        <div className="d-flex gap-2 mt-4">
          <button onClick={handleClearWishlist} className="btn btn-danger">
            Clear Wishlist
          </button>
          <Link href="/products" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    </Authenticated>
  );
};

export default WishlistPage;
