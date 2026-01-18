// SideBar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const SideBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Users", path: "/users" },
    { name: "Orders", path: "/orders" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <>
      {/* Overlay (click outside to close) */}
      {isOpen && (
        <div
          className="fixed inset-0  bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Menu Icon */}
      <div className="fixed top-6 right-4 z-50 md:hidden">
        {isOpen ? (
          <FaTimes
            size={28}
            className="cursor-pointer text-white"
            onClick={() => setIsOpen(false)}
          />
        ) : (
          <FaBars
            size={28}
            className="cursor-pointer text-white"
            onClick={() => setIsOpen(true)}
          />
        )}
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen w-64 bg-gray-900 text-white p-5 transform transition-transform duration-300 z-40
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0 md:static md:flex flex-col`}
      >
        <h1 className="text-xl font-bold mb-6">Admin Panel</h1>
        <nav className="space-y-4 flex-1">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded hover:text-gray-300"
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
};

export default SideBar;
