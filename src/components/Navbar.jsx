import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="flex justify-between items-center bg-black shadow px-8 py-4">
      <Link to="/" className=" text-2xl font-bold text-white">
        MEDIUM BY PRIYANKA
      </Link>

      <div className="space-x-6 flex items-center">
        <Link to="/" className="text-white">Home</Link>
        <button
          onClick={() => navigate("/create")}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full transition"
        >
           + Create
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
