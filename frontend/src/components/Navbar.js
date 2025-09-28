import { useState } from 'react';
import { FaSearch, FaTasks, FaRobot, FaFileAlt, FaHome } from 'react-icons/fa';

export default function Navbar() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <nav className="bg-[#001f4d] text-white flex items-center justify-between px-6 py-3 shadow-md">
      {/* Logo */}
      <div className="flex items-center space-x-2 font-bold text-xl">
        <span className="text-yellow-400"><FaRobot /></span>
        <span>SmartPrep AI</span>
      </div>

      {/* Nav Links */}
      <ul className="flex space-x-6 text-sm">
        <li className="flex items-center space-x-1 hover:text-yellow-400 cursor-pointer">
          <FaHome /><span>Home</span>
        </li>
        <li className="flex items-center space-x-1 hover:text-yellow-400 cursor-pointer">
          <FaFileAlt /><span>Question Papers</span>
        </li>
        <li className="flex items-center space-x-1 hover:text-yellow-400 cursor-pointer">
          <FaTasks /><span>My Tasks</span>
        </li>
        <li className="flex items-center space-x-1 hover:text-yellow-400 cursor-pointer">
          <FaRobot /><span>Chatbot</span>
        </li>
      </ul>

      {/* Search Bar */}
      <div className="flex items-center bg-white rounded-full px-3 py-1">
        <input
          type="text"
          placeholder="Search..."
          className="outline-none text-black text-sm px-2"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <FaSearch className="text-yellow-500 cursor-pointer" />
      </div>
    </nav>
  );
}
