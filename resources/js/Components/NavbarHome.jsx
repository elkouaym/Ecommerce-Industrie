import { Armchair, Check, Heart, Info, Menu, Search, ShoppingCart, User } from "lucide-react";
import { Link } from "@inertiajs/react";
import { useState } from "react";

const Navbarhome = () => {
    const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
    const [userDropdownOpen, setUserDropdownOpen] = useState(false);

    return (
        <div>
            {/* navbar top */}
            <div className="navbar_top flex items-center justify-center bg-[#272343] h-[45px] w-full">
                <div className="lg:container flex justify-between items-center">
                    <p className="flex items-center gap-2 text-sm font-inter font-normal text-white capitalize">
                        <Check /> Free on all orders over $50
                    </p>
                    <div className="navbar_top_right flex items-center gap-6">
                        <select defaultValue="Server location" className="bg-none h-[30px] w-[70px] text-sm font-inter font-normal capitalize text-white ">
                            <option>eng</option>
                            <option>bangla</option>
                        </select>
                        <button>
                            <Link className="text-sm text-white font-inter font-normal capitalize" href="/faqs">Faqs</Link>
                        </button>
                        <button>
                            <Link className="flex items-center text-sm text-white font-inter font-normal capitalize" href="/help">
                                <Info /> need help
                            </Link>
                        </button>
                    </div>
                </div>
            </div>

            {/* navbar middle */}
            <div className="navbar_middle flex items-center justify-center bg-[#f0f2f3] w-full h-[84px]">
                <div className="lg:container grid grid-cols-3 items-center">
                    <div className="logo_wrapper">
                        <Link href='/' className="text-3xl text-black font-inter font-medium capitalize flex items-center gap-2">
                            <Armchair size='2rem' color="#029fae" /> comforty
                        </Link>
                    </div>

                    <div className="search_box">
                        <form action="#" className="max-w-[443px] h-[44px] relative">
                            <input type="text" placeholder="Search here..." className="max-w-[443px] w-full h-full bg-white rounded-lg pl-4" />
                            <button className="absolute to-50% right-4 translate-y-1/2">
                                <Search size='22px' color="#272343" />
                            </button>
                        </form>
                    </div>

                    {/* navbar middle right */}
                    <div className="navbar_middle_right flex items-center gap-4">
                        <button className="btn capitalize">
                            <ShoppingCart /> cart <div className="badge badge-sm bg-[#029fae]">2</div>
                        </button>
                        <button className="btn capitalize">
                            <Heart />
                        </button>

                        {/* User Dropdown */}
                        <div className="dropdown relative">
                            <button 
                                tabIndex={0} 
                                role="button" 
                                className="btn m-1" 
                                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                            >
                                <User />
                            </button>
                            {userDropdownOpen && (
                                <ul className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm absolute">
                                    <li><Link href="/account">Account</Link></li>
                                    <li><Link href="/logout">Logout</Link></li>
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* navbar bottom */}
            <div className="navbar_bottom flex items-center justify-center w-full h-[75px] bg-white border-b-[1px] border-[#e1e3e5]">
                <div className="lg:container flex items-center justify-between">
                    <div className="navbar_bottom_left flex items-center gap-8">
                        {/* Categories Dropdown */}
                        <div className="dropdown relative">
                            <button 
                                tabIndex={0} 
                                role="button" 
                                className="btn m-1 flex items-center gap-5 capitalize"
                                onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                            >
                                <Menu /> all categories
                            </button>
                            {categoryDropdownOpen && (
                                <ul className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm absolute">
                                    <li><Link href="#">Chair</Link></li>
                                    <li><Link href="#">Pant</Link></li>
                                    <li><Link href="#">Shirt</Link></li>
                                    <li><Link href="#">T-Shirt</Link></li>
                                    <li><Link href="#">Jeans</Link></li>
                                </ul>
                            )}
                        </div>

                        {/* Navbar links */}
                        <nav className="hidden lg:flex items-center gap-8">
                            <Link href="/" className='text-sm text-[#029fae] font-inter font-medium capitalize'>Home</Link>
                            <Link href="/shop" className='text-sm text-[#636270] font-inter font-medium capitalize'>Shop</Link>
                            <Link href="/product" className='text-sm text-[#636270] font-inter font-medium capitalize'>Product</Link>
                            <Link href="/pages" className='text-sm text-[#636270] font-inter font-medium capitalize'>Pages</Link>
                            <Link href="/about" className='text-sm text-[#636270] font-inter font-medium capitalize'>About</Link>
                        </nav>

                        {/* Mobile Menu Button */}
                        <div className="lg:hidden">
                            <button onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)} className="btn">
                                <Menu />
                            </button>
                        </div>
                    </div>

                    <div className="navbar_bottom_right">
                        <p className="text-sm text-[#636270] font-inter font-normal capitalize">Contact: <span className="text-[#272343]">(808)555-0111</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbarhome;
