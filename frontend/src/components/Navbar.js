import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#282c34", color: "white" }}>
      <Link to="/register" style={{ margin: "0 10px", color: "white" }}>Register</Link>
      <Link to="/login" style={{ margin: "0 10px", color: "white" }}>Login</Link>
      <Link to="/change-password" style={{ margin: "0 10px", color: "white" }}>Change Password</Link>
    </nav>
  );
}

export default Navbar;
