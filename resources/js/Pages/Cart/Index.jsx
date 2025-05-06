import { useState } from "react";
import { router } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import CartComponent from "@/Components/CartComponent";

export default function Cart({ auth, cartItems , total }) {
  const [cart, setCart] = useState(cartItems);

  let timeout; // Variable pour le debounce

  const updateQuantity = (id, quantity) => {
    clearTimeout(timeout); // Annule la requête précédente si l'utilisateur tape rapidement

    timeout = setTimeout(() => {
      router.put(
        route("cart.update", id),
        { quantity },
        {
          onSuccess: (page) => setCart(page.props.cartItems),
        }
      );
    }, 500); // Délai de 500ms avant d'envoyer la requête
  };

  const removeItem = (id) => {
    router.delete(
      route("cart.remove", id),
      {},
      {
        onSuccess: (page) => setCart(page.props.cartItems),
      }
    );
  };

  const placeOrder = () => {
    router.post(route('cart.placeOrder'), {}, {
      onSuccess: () => {
        setCart([]); // Clear the cart
        alert("Order placed successfully!");
      },
    });
  };
  

  return (
    <AuthenticatedLayout user={auth.user}>
      <Head title="Cart" />

      <div className="w-100">

          <CartComponent />
        {/* <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold mb-6">Your Cart</h1>

          {cart.length === 0 ? (
            <p className="text-gray-600">Your cart is empty.</p>
          ) : (
            <div className="bg-white shadow-md rounded-lg p-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center border-b py-4"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={`/storage/${item.product.image}`}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div>
                      <h2 className="text-lg font-semibold">{item.product.name}</h2>
                      <p className="text-gray-600">${item.product.price}</p>
                      <input
                        type="number"
                        min="1"
                        defaultValue={item.quantity}
                        onChange={(e) => updateQuantity(item.id, e.target.value)}
                        className="w-16 border p-1 rounded"
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded"
                  >
                    Remove
                  </button>
                </div>
              ))}

                <div className="mt-6 text-right">
                      <h2 className="text-xl font-semibold">Total: ${total.toFixed(2)}</h2>
                </div>

              <button
                onClick={placeOrder}
                className="mt-4 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded"
              >
                Place Order
              </button>
            </div>
          )}
        </div> */}
      </div>
    </AuthenticatedLayout>
  );
}
