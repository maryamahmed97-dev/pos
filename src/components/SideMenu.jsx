import React from "react";
import { Link } from "react-router-dom";

export default function sideMenu() {
  return (
    <div className="w-50 h-dvh overflow-hidden bg-gray-950 text-white flex flex-col">
      <Link to="/admin">Dashboard</Link>
      <Link to="/admin/Menu">Menu</Link>
      <Link to="/admin/Staff">Staff management</Link>
      <Link to="/admin/Sales"> Sales report</Link>
    </div>
  );
}
