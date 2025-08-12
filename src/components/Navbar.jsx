import React from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome } from "@fortawesome/free-solid-svg-icons";
import '../components/navbar.css';

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    alert("Logged out!");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-4 shadow-sm">
      <FontAwesomeIcon icon={faHome} size="lg" />
      <div className="ms-auto d-flex align-items-center" >
        <input
          type="text"
          className="form-control me-3"
          placeholder="Search..."
          style={{ width: "200px" }}
        />
        <button className="btn btn-outline-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
