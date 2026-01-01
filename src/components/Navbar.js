// src/components/Navbar.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AiOutlineMenu } from 'react-icons/ai';
import { MdVideoCall, MdNotificationsNone } from 'react-icons/md';
import { BsPersonCircle } from 'react-icons/bs';

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search/${searchTerm}`);
      setSearchTerm('');
    }
  };

  return (
    <div className="flex items-center justify-between p-3 bg-white sticky top-0 z-50 shadow-md">
      {/* Left */}
      <div className="flex items-center gap-4">
        <AiOutlineMenu size={24} />
        <Link to="/">
          <h1 className="text-2xl font-bold text-red-600">YouTube</h1>
        </Link>
      </div>

      {/* Center - Search */}
      <form onSubmit={handleSubmit} className="flex items-center w-1/2">
        <input
          type="text"
          placeholder="Search"
          className="w-full p-2 border rounded-l-full border-gray-300 outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          type="submit"
          className="px-4 py-2 bg-gray-200 rounded-r-full hover:bg-gray-300"
        >
          🔍
        </button>
      </form>

      {/* Right */}
      <div className="flex items-center gap-6">
        <MdVideoCall size={24} />
        <MdNotificationsNone size={24} />
        <BsPersonCircle size={24} />
      </div>
    </div>
  );
};

export default Navbar;