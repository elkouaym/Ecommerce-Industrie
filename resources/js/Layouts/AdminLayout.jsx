// import { useState } from "react";
// import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
// import { Link } from "@inertiajs/react";
// import { Menu as MenuIcon, X, LayoutDashboard,LogOut,MessageSquareMore, FileBarChart2 , Boxes , Package, Users, ShoppingCart , Warehouse, ListChecks  } from "lucide-react";
// import UserDropdown from "@/Components/UserDropdown";



// const AdminLayout = ({ children,auth }) => {
//     const [isCollapsed, setIsCollapsed] = useState(true);

//     return (
//         <div className="flex h-screen bg-gray-100">
//             {/* Sidebar */}
//             <Sidebar collapsed={isCollapsed} className="h-full shadow-lg">
//                 <Menu 
//                             // menuItemStyles={{
//                             // button: ({ level, active, disabled }) => {
//                             //     // only apply styles on first level elements of the tree
//                             //     if (level === 0)
//                             //     return {
//                             //         color: disabled ? '#f5d9ff' : '#d359ff',
//                             //         backgroundColor: active ? '#ffff' : undefined,
//                             //     };
//                             // },
//                             // }}
//                 >
//                     {/* Toggle Sidebar Button */}
//                     <MenuItem onClick={() => setIsCollapsed(!isCollapsed)} icon={isCollapsed ? <MenuIcon /> : <X />}>
//                         {isCollapsed ? "" : "Close Menu"}
//                     </MenuItem>

//                     <MenuItem className="my-3"
//                     icon={<LayoutDashboard size={20}  />}
//                     component={<Link href={route("admin.dashboard")} />}> Dashboard</MenuItem>
//                     <MenuItem className="my-3"
//                     icon={<Package size={20}  />}
//                     component={<Link href={route("admin.products.index")} />}> Products</MenuItem>
//                     {/* <MenuItem component={<Link href={route("admin.categories.index")} />}> Categories</MenuItem> */}

//                     <SubMenu className="my-3" label="Orders" icon={<ShoppingCart size={20} />}>
//                         <MenuItem component={<Link href={route('admin.orders.index')} />}> Orders</MenuItem>
//                         <MenuItem component={<Link href={route('admin.customers.index')} />}> Customers</MenuItem>
//                         {/* <MenuItem icon={<Users size={18} />}  component={<Link/>}> Users</MenuItem> */}
//                     </SubMenu>


//                     <MenuItem className="my-3" icon={<Boxes size={24} />} component={<Link href={route("admin.categories.index")} />}>
//                         Categories
//                     </MenuItem>
//                     <MenuItem className="my-3"  icon={<Warehouse size={24} />}  component={<Link href={route('admin.stock.index')} />}>Stock Management</MenuItem>
//                     <MenuItem className="my-3"  icon={<Users size={22} />}  component={<Link href={route('admin.users.index')} />}>users</MenuItem>
//                     <MenuItem className="my-3"   icon={<ListChecks size={24} />}  component={<Link href={route('admin.tasks.index')} />}>Tasks</MenuItem>
//                     <MenuItem className="my-3"   icon={<MessageSquareMore  size={24} />}  component={<Link href={route('admin.reviews.index')} />}>Reviews</MenuItem>
//                     <MenuItem className="my-3" icon={<FileBarChart2 size={24} />} component={<Link href={route('admin.reports.index')}/>} >
//                             Reports & Analytics
//                     </MenuItem>



//                     <MenuItem 
//                         icon={<LogOut size={24} />}
//                         className="text-red-500 "
//                     >
//                         <Link href={route("admin.logout")} method="post" as="button" className="w-full text-left">
//                             Logout
//                         </Link>
//                     </MenuItem>

//                 </Menu>
//             </Sidebar>

//             {/* Main Content */}
//             <div className="flex-1 flex flex-col">
//                 {/* Header */}
//                 <header className="bg-white shadow-md p-4 flex justify-between items-center">
//                     <button onClick={() => setIsCollapsed(!isCollapsed)} className="md:hidden">
//                         <MenuIcon size={50} />
//                     </button>
//                     <h1 className="text-xl font-bold">Admin Panel</h1> <Users size={18} />
//                     <UserDropdown authUser={auth.user} />
//                 </header>

//                 {/* Page Content */}
//                 <main className="p-6 overflow-auto">{children}</main>
//             </div>
//         </div>
//     );
// };

// export default AdminLayout;


import { useState, useEffect } from "react";
import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import { Link } from "@inertiajs/react";
import {
  Menu as MenuIcon,
  X,
  LayoutDashboard,
  LogOut,
  MessageSquareMore,
  FileBarChart2,
  Boxes,
  Package,
  Users,
  ShoppingCart,
  Warehouse,
  ListChecks,
  Bell,
  Search
} from "lucide-react";
import UserDropdown from "@/Components/UserDropdown";

const AdminLayout = ({ children, auth }) => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [notifications, setNotifications] = useState(3); // Example notification count

  // Handle responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsCollapsed(true);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="relative">
        <Sidebar
          collapsed={isCollapsed}
          width="250px"
          collapsedWidth="80px"
          className="h-full border-r border-gray-200 transition-all duration-300"
          backgroundColor="#ffffff"
          rootStyles={{
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
          }}
        >
          <div className="p-4 flex items-center justify-center mb-6">
            {!isCollapsed ? (
              <h2 className="text-xl font-bold text-indigo-600">AdminPanel</h2>
            ) : (
              <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center">
                <span className="text-white font-bold">A</span>
              </div>
            )}
          </div>

          <Menu
            menuItemStyles={{
              button: ({ active }) => ({
                backgroundColor: active ? "#EEF2FF" : undefined,
                color: active ? "#4F46E5" : "#64748b",
                fontWeight: active ? "600" : "500",
                "&:hover": {
                  backgroundColor: "#F5F7FF",
                  color: "#4F46E5",
                },
                transition: "all 0.3s ease",
                borderRadius: "8px",
                margin: "0 8px 4px 8px",
                padding: "10px 12px",
              }),
              icon: ({ active }) => ({
                color: active ? "#4F46E5" : "#64748b",
              }),
              subMenuContent: () => ({
                backgroundColor: "#ffffff",
                marginLeft: "24px",
              }),
            }}
          >
            {/* Toggle Sidebar Button */}
            <MenuItem
              onClick={() => setIsCollapsed(!isCollapsed)}
              icon={isCollapsed ? <MenuIcon size={20} /> : <X size={20} />}
              className="mb-4"
            >
              {!isCollapsed && "Toggle Menu"}
            </MenuItem>

            <MenuItem
              icon={<LayoutDashboard size={20} />}
              component={<Link href={route("admin.dashboard")} />}
            >
              Dashboard
            </MenuItem>

            <MenuItem
              icon={<Package size={20} />}
              component={<Link href={route("admin.products.index")} />}
            >
              Products
            </MenuItem>

            <SubMenu label="Orders" icon={<ShoppingCart size={20} />}>
              <MenuItem component={<Link href={route("admin.orders.index")} />}>
                Orders
              </MenuItem>
              <MenuItem component={<Link href={route("admin.customers.index")} />}>
                Customers
              </MenuItem>
            </SubMenu>

            <MenuItem
              icon={<Boxes size={20} />}
              component={<Link href={route("admin.categories.index")} />}
            >
              Categories
            </MenuItem>

            <MenuItem
              icon={<Warehouse size={20} />}
              component={<Link href={route("admin.stock.index")} />}
            >
              Stock Management
            </MenuItem>

            <MenuItem
              icon={<Users size={20} />}
              component={<Link href={route("admin.users.index")} />}
            >
              Users
            </MenuItem>

            <MenuItem
              icon={<ListChecks size={20} />}
              component={<Link href={route("admin.tasks.index")} />}
            >
              Tasks
            </MenuItem>

            <MenuItem
              icon={<MessageSquareMore size={20} />}
              component={<Link href={route("admin.reviews.index")} />}
            >
              Reviews
            </MenuItem>

            <MenuItem
              icon={<FileBarChart2 size={20} />}
              component={<Link href={route("admin.reports.index")} />}
            >
              Reports & Analytics
            </MenuItem>

            <div className="mt-auto"></div>

            <MenuItem
              icon={<LogOut size={20} />}
              className="mt-8 text-red-500"
            >
              <Link
                href={route("admin.logout")}
                method="post"
                as="button"
                className="w-full text-left"
              >
                Logout
              </Link>
            </MenuItem>
          </Menu>
        </Sidebar>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 p-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="mr-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <MenuIcon size={20} />
              </button>
              
              
            </div>
              <div className="relative hidden md:block">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white w-64 transition-all"
                />
                <Search size={18} className="absolute left-3 top-2.5 text-gray-500" />
              </div>

            <div className="flex items-center gap-4">
              {/* Notification Bell */}
              <div className="relative">
                <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                  <Bell size={20} />
                  {notifications > 0 && (
                    <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                      {notifications}
                    </span>
                  )}
                </button>
              </div>

              {/* User Profile */}
              <UserDropdown authUser={auth.user} />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-auto bg-gray-50">
          <div className=" mx-auto">
            {/* Breadcrumb can go here */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;