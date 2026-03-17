import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="bg-gray-600 p-4 flex items-center justify-center gap-5">
      <nav className="flex items-center justify-center gap-5 text-xl font-bold text-white">
        <Link to="/">
          Home
        </Link>
        <Link to="/about">
          About
        </Link>
        <Link to="/contact">
          Contact
        </Link>
      </nav>
    </div>
  );
};

export default Navbar;