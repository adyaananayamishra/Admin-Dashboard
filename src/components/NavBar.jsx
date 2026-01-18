import React from 'react';

const NavBar = () => {
    return (
        <nav className="bg-gray-800 p-4 text-white shadow px-6 py-4 flex-1 justify-between">
            <h1 className="text-xl font-bold">Admin</h1>
            <p className="text-sm">Welcome, Admin!</p>
        </nav>
    );
};

export default NavBar;