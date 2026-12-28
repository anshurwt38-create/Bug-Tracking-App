
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Bug,
  UserCheck,
  PlusCircle,
  FolderKanban,
  Users,
  ChartColumn,
  Settings,
  LogOut
} from "lucide-react";

import "./Sidebar.css";

function Sidebar() {
      const navigate = useNavigate();

      const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      navigate("/login", { replace: true });
    }
  };



  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "All Bugs", path: "/bugs", icon: Bug },
    { name: "My Bugs", path: "/mybugs", icon: UserCheck },
    { name: "Create Bug", path: "/dashboard/bugs/create", icon: PlusCircle },
    { name: "Projects", path: "/projects", icon: FolderKanban },
    { name: "Users", path: "/users", icon: Users },
    { name: "Reports", path: "/reports", icon: ChartColumn },
    { name: "Settings",path:"/settings",icon:Settings},
    //  { name: "Create Bug", path: "/dashboard/bugs/create",icon:PlusCircle}, 
     {name:"Details",path:"/bugs/:id",icon:Bug},
    //  {name:"Login",path:"/",icon:UserCheck},
      {name:"Forgot Password",path:"/forgot-password",icon:UserCheck},
  ];

  return (
    //  <aside className="sidebar">
    //   {/* Your existing sidebar content */}

    //   <button
    //     className="logout-btn"
    //     onClick={handleLogout}
    //   >
    //     Logout
    //   </button>
    

    <aside className="sidebar">

      <div className="logo">
        <Bug size={26} />
        <h2>BugTrack</h2>
      </div>

      <p className="menu-title">MAIN MENU</p>

      <nav className="sidebar-menu">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.path}
              key={item.name}
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}

      </nav>

      <div className="sidebar-footer">

        {/* <NavLink to="/settings" className="nav-item">
          <Settings size={20} />
          <span>Settings</span>
        </NavLink> */}

        <button className="logout" onClick={handleLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>

      </div>

      </aside>
    // </aside>
  );
}

export default Sidebar;
