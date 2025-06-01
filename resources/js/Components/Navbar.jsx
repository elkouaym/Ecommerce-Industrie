import { useState, useEffect } from "react";
import { Link, usePage } from "@inertiajs/react";
import { ShoppingCart, Heart, User, Menu, X, Search, Check,HelpCircle,  Facebook, Twitter, Instagram,  } from "lucide-react";
import { useSelector } from "react-redux";

const Navbar = ({ user }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const cartCount = useSelector((state) => state.cc);
    const wishCount = useSelector((state) => state.rc);
    const { categories } = usePage().props;
    const [isScrolled, setIsScrolled] = useState(false);

    

    return (
    
<header>
  {/* Top Bar */}
  <div className="bg-black text-white h-[50px] text-sm  py-2">
  {/* <div className={` h-[50px] text-sm text-white  py-2 transition-all duration-300 ${isScrolled ? "bg-black shadow-md" : "bg-black opacity-60"}`}> */}
    <div className="mx-auto flex flex-wrap justify-between items-center mt-1 px-4">
      <p className="flex items-center gap-2">
        📞 +212 600000000 | ✉ contactF5C@ecommerce.com
      </p>
      <p className="flex items-center gap-2">
        <Check /> Livraison gratuite à partir de 500 DH
      </p>
      <p className="flex items-center gap-2">
        <Facebook />
        <Instagram />
        <Twitter />
        <HelpCircle className="w-6 h-6 text-white" />
        <a href="#" className="text-decoration-none text-white fw-bold">
          Help Center
        </a>
      </p>
    </div>
  </div>

  {/* Navbar */}
  <nav className="bg-white">
  {/* <nav className={` transition-all duration-300 ${isScrolled ? "bg-white shadow-md" : "bg-white opacity-50"}`}> */}
    <div className="mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        {/* Logo */}
        <Link
          href="/"
          className="fs-4 font-bold text-gray-800 navbar-brand p-3"
        >
          <i>F5C INDUSTRIE</i>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:block">
          <ul className="nav flex items-center">
          <li className="nav-item group relative">
                <Link
                  href="/"
                  className="nav-link text-black me-3 font-bold text-decoration-none transition-colors duration-300 group-hover:text-indigo-600"
                >
                  Home
                  <span className="absolute left-0 bottom-0 w-0 h-1 bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
                </Link>
            </li>
            <li className="nav-item group relative">
                <Link
                  href="/products"
                  className="nav-link text-black me-3 font-bold text-decoration-none transition-colors duration-300 group-hover:text-indigo-600"
                >
                  Products
                  <span className="absolute left-0 bottom-0 w-0 h-1 bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
                </Link>
            </li>
            <li className="nav-item dropdown ">
              <a
                className="nav-link  dropdown-toggle text-black"
                href="#"
                id="navbarDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
              >
                Categories
              </a>
              <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                {categories.map((category) => (
                  <li key={category.id} className="hover:border-l-4 border-indigo-400 p-2">
                    <a
                      className="dropdown-item"
                      role="button"
                      href="/products"
                    >
                      {category.name}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
            <li className="nav-item group relative">
                <Link
                  href="/orders"
                  className="nav-link text-black me-3 font-bold text-decoration-none transition-colors duration-300 group-hover:text-indigo-600"
                >
                  Orders
                  <span className="absolute left-0 bottom-0 w-0 h-1 bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>

              <li className="nav-item group relative">
                <Link
                  href="/about"
                  className="nav-link text-black me-3 font-bold text-decoration-none transition-colors duration-300 group-hover:text-indigo-600"
                >
                  About us
                  <span className="absolute left-0 bottom-0 w-0 h-1 bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
                </Link>
            </li>

            <li className="nav-item group relative">
              <Link
                href="/contact"
                className="nav-link text-black me-3 font-bold text-decoration-none transition-colors duration-300 group-hover:text-indigo-600"
              >
                Contact
                <span className="absolute left-0 bottom-0 w-0 h-1 bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>

          </ul>
        </div>

        {/* Right Icons */}
        <div className="flex items-center space-x-4">
          <Search
            className="w-6 h-6 text-gray-600 hover:text-gray-900"
            role="button"
            onClick={() => setIsSearchOpen(true)}
          />
          <Link href="/wishes" className="relative">
            <Heart className="w-6 h-6 text-gray-600 hover:text-gray-900" />
            {wishCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
                {wishCount}
              </span>
            )}
          </Link>
          <Link href="/cart" className="relative">
            <ShoppingCart className="w-6 h-6 text-gray-600 hover:text-gray-900" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-blue-500 text-white text-xs rounded-full px-1">
                {cartCount}
              </span>
            )}
          </Link>
          <div className="relative">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center space-x-2"
            >
              <User className="w-6 h-6 text-gray-600 hover:text-gray-900" />
              <span>{user ? user.name : "Connexion"}</span>
            </button>
            {isOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-md z-50">
                {user ? (
                  <div>
                    <Link
                      href="/profile"
                      as="button"
                      className="block px-4 py-2 w-full text-left text-gray-700 hover:bg-gray-100"
                    >
                      Profil
                    </Link>
                    <Link
                      href="/orders"
                      as="button"
                      className="block px-4 py-2 w-full text-left text-gray-700 hover:bg-gray-100"
                    >
                      Orders
                    </Link>
                    <Link
                      href={route("logout")}
                      method="post"
                      as="button"
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Déconnexion
                    </Link>
                  </div>
                ) : (
                  <div>
                    <Link
                      href="/login"
                      as="button"
                      className="block mx-auto w-full px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Login
                    </Link>
                    <Link
                      href="/register"
                      as="button"
                      className="block mx-auto w-full px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
          >
            {menuOpen ? (
              <X className="w-6 h-6 text-gray-600" />
            ) : (
              <Menu className="w-6 h-6 text-gray-600" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md p-4 space-y-3">
          <Link href="/" className="block text-gray-600 hover:text-gray-900">
            Accueil
          </Link>
          <Link
            href="/products"
            className="block text-gray-600 hover:text-gray-900"
          >
            Produits
          </Link>
          <Link
            href="/contact"
            className="block text-gray-600 hover:text-gray-900"
          >
            Contact
          </Link>
        </div>
      )}
    </div>
  </nav>

  {/* Search Modal */}
  {isSearchOpen && (
    <div
      className="fixed top-0 left-0 w-full h-full bg-white flex flex-col justify-center items-center z-50"
    >
      <X
        className="absolute top-3 right-3"
        size={32}
        role="button"
        onClick={() => setIsSearchOpen(false)}
      />
      <input
        type="text"
        className="form-control w-3/4 text-center text-xl py-2"
        placeholder="Rechercher..."
        autoFocus
      />
    </div>
  )}
</header>

    );
};

export default Navbar;
