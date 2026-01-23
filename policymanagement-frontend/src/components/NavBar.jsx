import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/Navbar.css";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="navbar-left">
        <span
          className="app-title"
          onClick={() =>
            navigate(user?.role === "ADMIN" ? "/admin" : "/customer")
          }
        >
          Insurance Portal
        </span>
      </div>

      {/* RIGHT */}
      <div className="navbar-right">
        <div
          className="user-box"
          onClick={() => setOpen(!open)}
        >
          <div className="user-avatar">
            {user?.username?.charAt(0).toUpperCase()}
          </div>

          <span className="username">
            {user?.username}
          </span>
        </div>

        {open && (
          <div className="dropdown">
            {/* <p className="dropdown-item">
              Role: {user?.role}
            </p>

            <hr /> */}

            <p
              className="dropdown-item logout"
              onClick={handleLogout}
            >
              Logout
            </p>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
