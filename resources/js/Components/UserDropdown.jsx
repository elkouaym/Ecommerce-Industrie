// import { Menu } from "@headlessui/react";
// import { Link } from "@inertiajs/react";
// import { ChevronDown } from "lucide-react";

// const UserDropdown = ({ authUser }) => {
//   return (
//     <Menu as="div" className="relative inline-block text-left">
//       <Menu.Button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
//         {authUser.name}
//         <ChevronDown className="w-4 h-4" />
//       </Menu.Button>

//       <Menu.Items className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg">
//         <Menu.Item>
//           {({ active }) => (
//             <Link
//               href={route("admin.logout")}
//               method="post"
//               as="button"
//               className={`block w-full text-left px-4 py-2 text-gray-700 ${active ? "bg-gray-100" : ""}`}
//             >
//               Log Out
//             </Link>
//           )}
//         </Menu.Item>
//       </Menu.Items>
//     </Menu>
//   );
// };

// export default UserDropdown;


import { useState, useRef, useEffect } from "react";
import { Link } from "@inertiajs/react";
import { User, Settings, LogOut, Bell, Sun, Moon, ChevronRight } from "lucide-react";

const UserDropdown = ({ authUser }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setIsOpen(!isOpen);
  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={toggleDropdown}
        className="flex items-center gap-2 bg-white px-2 py-1 rounded-full border border-gray-200 hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
      >
        <div className="flex w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 text-white overflow-hidden shadow-inner items-center justify-center">
          {authUser.avatar ? (
            <img 
              src={authUser.avatar} 
              alt={authUser.name} 
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="font-semibold text-sm">
              {authUser.name.charAt(0).toUpperCase()}
            </span>
          )}
        </div>
        
        <span className="text-sm font-medium text-gray-700 mr-1 hidden sm:block">
          {authUser.name.split(' ')[0]}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl py-3 z-50 border border-gray-100 overflow-hidden">
          {/* Header with user info */}
          <div className="px-4 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white mb-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg border border-white/30">
                {authUser.avatar ? (
                  <img 
                    src={authUser.avatar} 
                    alt={authUser.name} 
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <span className="text-white text-lg font-semibold">
                    {authUser.name.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <div>
                <p className="font-semibold">{authUser.name}</p>
                <p className="text-xs text-white/80 truncate max-w-[180px]">{authUser.email}</p>
              </div>
            </div>
          </div>
          
          {/* Menu Items */}
          <div className="px-2">

            <Link 
              href={route("profile.edit")} 
              className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg group transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center mr-3 group-hover:bg-blue-200 transition-colors">
                <User size={16} className="text-blue-600" />
              </div>
              <span className="text-sm font-medium">My Profile</span>
              <ChevronRight size={16} className="ml-auto text-gray-400" />
            </Link>
            
            <div className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg group transition-colors cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center mr-3 group-hover:bg-amber-200 transition-colors">
                {isDarkMode ? 
                  <Moon size={16} className="text-amber-600" /> : 
                  <Sun size={16} className="text-amber-600" />
                }
              </div>
              <span className="text-sm font-medium">
                {isDarkMode ? "Dark Mode" : "Light Mode"}
              </span>
              
              {/* Toggle Switch */}
              <div 
                className={`ml-auto w-10 h-5 rounded-full flex items-center p-0.5 cursor-pointer ${isDarkMode ? 'bg-indigo-600' : 'bg-gray-300'}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleDarkMode();
                }}
              >
                <div 
                  className={`w-4 h-4 rounded-full bg-white transform transition-transform ${isDarkMode ? 'translate-x-5' : 'translate-x-0'}`}
                ></div>
              </div>
            </div>
            
            <Link 
              className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg group transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center mr-3 group-hover:bg-purple-200 transition-colors">
                <Settings size={16} className="text-purple-600" />
              </div>
              <span className="text-sm font-medium">Settings</span>
              <ChevronRight size={16} className="ml-auto text-gray-400" />
            </Link>
            
            <div className="my-2 border-t border-gray-100"></div>
            
            <Link 
              href={route("admin.logout")} 
              method="post" 
              as="button"
              className="flex items-center px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg group transition-colors w-full"
              onClick={() => setIsOpen(false)}
            >
              <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center mr-3 group-hover:bg-red-200 transition-colors">
                <LogOut size={16} className="text-red-600" />
              </div>
              <span className="text-sm font-medium">Sign Out</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDropdown;