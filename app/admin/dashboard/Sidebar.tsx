import Link from "next/link";
import { Roboto as RobotoFont } from "next/font/google";
import { usePathname } from "next/navigation";
const roboto = RobotoFont({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const Sidebar = () => {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: "📊" },
    { name: "Properties", href: "/admin/properties", icon: "🏢" },
    { name: "Listings", href: "/admin/listings", icon: "📋" },
    // { name: "Agents", href: "/admin/agents", icon: "👥" },
    // { name: "Users", href: "/admin/users", icon: "👤" },
    // { name: "Inquiries", href: "/admin/inquiries", icon: "❓" },
    { name: "Settings", href: "/admin/settings", icon: "⚙️" },
  ];

  return (
    <div className="h-full flex flex-col bg-white border-r border-gray-200">
      <div className="p-4">
        <h1 className={`${roboto.className} text-xl font-bold text-indigo-600`}>
          RealEstate Admin
        </h1>
      </div>

      <nav className="flex-1 px-2 py-4">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  pathname === item.href
                    ? "bg-indigo-100 text-indigo-800"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center">
          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-700">Admin User</p>
            <p className="text-xs text-gray-500">admin@example.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
