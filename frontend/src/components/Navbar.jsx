import React from "react";
import { Link } from "react-router";

function Navbar() {
  return (
    <div className="navbar bg-indigo-600 shadow text-white px-6">
      {/* Left side - Home + Login */}
      <div className="navbar-start flex gap-2">
        <Link to={"/"} className="btn btn-ghost text-lg text-white">
          Home
        </Link>
        <Link to={"/signup"} className="btn btn-ghost text-lg text-white">
          Sign up
        </Link>
      </div>

      {/* Center - Big Title (no link) */}
      <div className="navbar-center">
        <span className="text-4xl font-extrabold tracking-wide">
          Text to Resume AI
        </span>
      </div>

      {/* Right side - Nav links */}
      <div className="navbar-end">
        <ul className="menu menu-horizontal px-1 text-lg">
          <li>
            <Link to={"/about"}>About</Link>
          </li>
          <li>
            <Link to={"/services"}>Services</Link>
          </li>
          <li>
            <Link to={"/contact"}>Contact Us</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
