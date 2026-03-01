import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/", icon: "🏠" },
    { name: "Mess Menu", path: "/menu", icon: "🍲" },
    { name: "Profile", path: "/profile", icon: "👤" },
    { name: "Live Bill", path: "/billing", icon: "💰" },
    { name: "Feedback", path: "/feedback", icon: "💬" },
    { name: "Rules", path: "/rules", icon: "📋" },
  ];

  return (
    <aside className="w-64 bg-brand-dark border-r border-slate-800 h-screen sticky top-0 flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <span className="text-brand-blue font-black underline">Nexus</span>
          Mess
        </h1>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
              location.pathname === item.path
                ? "bg-brand-primary text-white shadow-lg shadow-orange-900/40"
                : "text-stone-400 hover:bg-stone-800 hover:text-brand-secondary"
            }`}
          >
            <span>{item.icon}</span>
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="w-full flex items-center gap-3 p-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all">
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};
export default Sidebar;
