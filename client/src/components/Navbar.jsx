import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <nav className="bg-black text-white px-6 py-4 flex items-center justify-between">
      <Link to="/" className="text-green-400 text-xl font-bold tracking-tight">
        MzansiBuilds
      </Link>

      {user && (
        <div className="flex items-center gap-6 text-sm">
          <Link to="/" className="hover:text-green-400 transition">
            Live Feed
          </Link>
          <Link to="/my-projects" className="hover:text-green-400 transition">
            My Projects
          </Link>
          <Link to="/celebration-wall" className="hover:text-green-400 transition">
            Celebration Wall
          </Link>
          <button
            onClick={handleLogout}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded transition"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}