import { useState } from "react";
import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import { Link } from "@inertiajs/react";
import { Menu as MenuIcon, X, LayoutDashboard,LogOut,MessageSquareMore, FileBarChart2 , Boxes , Package, Users, ShoppingCart , Warehouse, ListChecks  } from "lucide-react";
import UserDropdown from "@/Components/UserDropdown";



const AdminLayout = ({ children,auth }) => {
    const [isCollapsed, setIsCollapsed] = useState(true);

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <Sidebar collapsed={isCollapsed} className="h-full shadow-lg">
                <Menu className=""
                            // menuItemStyles={{
                            // button: ({ level, active, disabled }) => {
                            //     // only apply styles on first level elements of the tree
                            //     if (level === 0)
                            //     return {
                            //         color: disabled ? '#f5d9ff' : '#d359ff',
                            //         backgroundColor: active ? '#ffff' : undefined,
                            //     };
                            // },
                            // }}
                >
                    {/* Toggle Sidebar Button */}
                    <MenuItem onClick={() => setIsCollapsed(!isCollapsed)} icon={isCollapsed ? <MenuIcon /> : <X />}>
                        {isCollapsed ? "" : "Close Menu"}
                    </MenuItem>

                    <MenuItem className="my-3"
                    icon={<LayoutDashboard size={20}  />}
                    component={<Link href={route("admin.dashboard")} />}> Dashboard</MenuItem>
                    <MenuItem className="my-3"
                    icon={<Package size={20}  />}
                    component={<Link href={route("admin.products.index")} />}> Products</MenuItem>
                    {/* <MenuItem component={<Link href={route("admin.categories.index")} />}> Categories</MenuItem> */}

                    <SubMenu className="my-3" label="Orders" icon={<ShoppingCart size={20} />}>
                        <MenuItem component={<Link href={route('admin.orders.index')} />}> Orders</MenuItem>
                        <MenuItem component={<Link href={route('admin.customers.index')} />}> Customers</MenuItem>
                        {/* <MenuItem icon={<Users size={18} />}  component={<Link/>}> Users</MenuItem> */}
                    </SubMenu>


                    <MenuItem className="my-3" icon={<Boxes size={24} />} component={<Link href={route("admin.categories.index")} />}>
                        Categories
                    </MenuItem>
                    <MenuItem className="my-3"  icon={<Warehouse size={24} />}  component={<Link href={route('admin.stock.index')} />}>Stock Management</MenuItem>
                    <MenuItem className="my-3"  icon={<Users size={22} />}  component={<Link href={route('admin.users.index')} />}>users</MenuItem>
                    <MenuItem className="my-3"   icon={<ListChecks size={24} />}  component={<Link href={route('admin.tasks.index')} />}>Tasks</MenuItem>
                    <MenuItem className="my-3"   icon={<MessageSquareMore  size={24} />}  component={<Link href={route('admin.reviews.index')} />}>Reviews</MenuItem>
                    <MenuItem className="my-3" icon={<FileBarChart2 size={24} />} component={<Link href={route('admin.reports.index')}/>} >
                            Reports & Analytics
                    </MenuItem>



                    <MenuItem 
                        icon={<LogOut size={24} />}
                        className="text-red-500 "
                    >
                        <Link href={route("admin.logout")} method="post" as="button" className="w-full text-left">
                            Logout
                        </Link>
                    </MenuItem>

                </Menu>
            </Sidebar>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <header className="bg-white shadow-md p-4 flex justify-between items-center">
                    <button onClick={() => setIsCollapsed(!isCollapsed)} className="md:hidden">
                        <MenuIcon size={50} />
                    </button>
                    <h1 className="text-xl font-bold">Admin Panel</h1> <Users size={18} />
                    <UserDropdown authUser={auth.user} />
                </header>

                {/* Page Content */}
                <main className="p-6 overflow-auto">{children}</main>
            </div>
        </div>
    );
};

export default AdminLayout;
