import React from "react";

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">CollabTool</h1>
      <div className="flex items-center gap-4">
        <span>{user?.name || "Guest"}</span>
        {user && (
          <button
            onClick={onLogout}
            className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-200"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;