import { SIDEBAR_ITEMS } from "@/constants/navigation-constants";
import { Link, useLocation } from "react-router-dom";

export const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-20 flex-shrink-0 hidden md:block">
      <div className="fixed left-90 top-32 flex flex-col gap-4 rounded-full bg-primary p-4 shadow-lg">
        {SIDEBAR_ITEMS.map((item) => {
          const isActive = location.pathname === item.href;

          return (
            <Link
              to={item.href}
              key={item.id}
              className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
                isActive
                  ? "bg-white/20 text-white"
                  : "text-white hover:bg-white/10"
              }`}
              aria-label={item.label}
            >
              <img src={item.icon} alt={item.label} className="h-6 w-6" />
            </Link>
          );
        })}
      </div>
    </aside>
  );
};
