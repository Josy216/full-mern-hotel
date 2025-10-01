import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        padding: "10px",
        background: "#ccc",
      }}
    >
      <Link
        to="/"
        style={{
          fontSize: "24px",
          fontWeight: "bold",
          textDecoration: "none",
          background: "red",
          padding: "10px",
        }}
      >
        user
      </Link>
      <Link
        to="/admin"
        style={{
          fontSize: "24px",
          padding: "10px",
          fontWeight: "bold",
          textDecoration: "none",
          background: "yellow",
        }}
      >
        Admin
      </Link>
      <Link
        to="/addmenu"
        style={{
          fontSize: "24px",
          fontWeight: "bold",
          textDecoration: "none",
          background: "red",
          padding: "10px",
        }}
      >
        Add menu
      </Link>
    </div>
  );
}

export default Header
