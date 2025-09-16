import { useState } from "react";
import { TfiAlignJustify } from "react-icons/tfi";
import { NavLink } from "react-router-dom";

// Navigation Links Component
const Navlinks = ({ isMobile = false }) => {
  return (
    <div className={`flex ${isMobile ? 'flex-col space-y-4' : 'md:space-x-12 mr-8 space-x-8'}`}>
      <NavLink
        to="/home"
        className={({ isActive }) => 
          `relative px-3 py-2 rounded-lg font-medium transition-all duration-300 ${
            isActive 
              ? 'text-camel bg-camel/10 border border-camel/20' 
              : 'text-white hover:text-camel hover:bg-white/5'
          }`
        }
      >
        Home
        <span className="absolute inset-x-0 bottom-0 h-0.5 bg-camel transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
      </NavLink>
      <NavLink
        to="/menu"
        className={({ isActive }) => 
          `relative px-3 py-2 rounded-lg font-medium transition-all duration-300 ${
            isActive 
              ? 'text-camel bg-camel/10 border border-camel/20' 
              : 'text-white hover:text-camel hover:bg-white/5'
          }`
        }
      >
        Menu
        <span className="absolute inset-x-0 bottom-0 h-0.5 bg-camel transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
      </NavLink>
    </div>
  );
};

// Main Navigation Component
export default function Nav() {
  const [isopen, setIsOpen] = useState(false);

  const toggleNavBar = () => {
    setIsOpen(!isopen);
  };

  return (
    <>
      <nav className="flex items-center w-full md:w-auto">
        {/* Desktop Navigation */}
        <div className="md:flex justify-center w-full hidden">
          <Navlinks />
        </div>

        {/* Mobile Navigation Button */}
        <div className="md:hidden flex items-center ml-auto z-30">
          <button 
            onClick={toggleNavBar} 
            className="text-white hover:text-camel p-2 rounded-lg hover:bg-white/5 transition-all duration-300"
            aria-label="Toggle navigation menu"
          >
            <TfiAlignJustify size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      {isopen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-20 md:hidden" onClick={toggleNavBar}></div>
      )}

      {/* Mobile Navigation Menu */}
      {isopen && (
        <div className="fixed top-16 right-4 bg-gray-nav-bg/95 backdrop-blur-custom border border-camel/20 rounded-lg shadow-xl p-6 z-30 md:hidden animate-in slide-in-from-top-2 duration-300">
          <Navlinks isMobile={true} />
        </div>
      )}
    </>
  );
}
