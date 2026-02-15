import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../hooks/useAuth";

const AppLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col md:flex-row">
      <Sidebar userName={user?.name || user?.email || "User"} onLogout={handleLogout} />

      <main className="w-full p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
