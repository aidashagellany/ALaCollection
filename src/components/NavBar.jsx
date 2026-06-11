import { useState } from "react";
import { Link } from "react-router-dom";
// import {logo} from "../public/logo.jpg"



export default function Header() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="  w-full bg-[#FFF2DF] text-[#3E2522] shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">


        {/* LOGO */}
        <Link to="/" className="text-2xl font-bold font-poppins text-[#3E2522]">
       {/* <img src={logo} alt="" /> */}

        </Link>

        {/* DESKTOP MENU */}
        <nav className="hidden lg:flex gap-6 font-inter">
          <Link to="/" className="hover:text-[#D3A376] transition">Home</Link>
          <Link to="/cart" className="hover:text-[#D3A376] transition">Cart</Link>
          <Link to="/blog" className="hover:text-[#D3A376] transition">Blog</Link>
          <Link to="/contact" className="hover:text-[#D3A376] transition">Contact</Link>
        </nav>

        {/* MOBILE HAMBURGER */}
        <button
          onClick={() => setShowMenu(prev => !prev)}
          className="lg:hidden p-2 rounded-md bg-[#D3A376] hover:bg-[#ffE0B2] transition text-[#3E2522] font-bold"
        >
          {showMenu ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      {showMenu && (
        <div className="lg:hidden bg-[#FFF2DF] shadow-md flex flex-col">
          <Link onClick={() => setShowMenu(false)} to="/" className="p-4 border-b hover:bg-[#ffE0B2]">Home</Link>
          <Link onClick={() => setShowMenu(false)} to="/cart" className="p-4 border-b hover:bg-[#ffE0B2]">Cart</Link>
          <Link onClick={() => setShowMenu(false)} to="/blog" className="p-4 border-b hover:bg-[#ffE0B2]">Blog</Link>
          <Link onClick={() => setShowMenu(false)} to="/contact" className="p-4 hover:bg-[#ffE0B2]">Contact</Link>
        </div>
      )}
    </header>
  );
}