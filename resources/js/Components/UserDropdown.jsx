import { Menu } from "@headlessui/react";
import { Link } from "@inertiajs/react";
import { ChevronDown } from "lucide-react";

const UserDropdown = ({ authUser }) => {
  return (
    <Menu as="div" className="relative inline-block text-left">
      <Menu.Button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
        {authUser.name}
        <ChevronDown className="w-4 h-4" />
      </Menu.Button>

      <Menu.Items className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg">
        <Menu.Item>
          {({ active }) => (
            <Link
              href={route("admin.logout")}
              method="post"
              as="button"
              className={`block w-full text-left px-4 py-2 text-gray-700 ${active ? "bg-gray-100" : ""}`}
            >
              Log Out
            </Link>
          )}
        </Menu.Item>
      </Menu.Items>
    </Menu>
  );
};

export default UserDropdown;
