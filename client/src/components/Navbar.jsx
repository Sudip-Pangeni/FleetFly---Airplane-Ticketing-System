import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from "../photos/logo.png";

const Navbar = ({ user, isAdmin, onLogout }) => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Change to sidebar after scrolling 300px
      if (window.scrollY > 300) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
        setSidebarOpen(false); // Close sidebar when scrolling back to top
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    onLogout();
    navigate('/');
    setSidebarOpen(false);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Regular navbar (before scroll)
  if (!isScrolled) {
    return (
      <nav className="bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg w-8/12 z-50 fixed left-1/2 transform -translate-x-1/2 mt-2 rounded-[50px]">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-[5px]">
            <Link to="/" className="text-2xl font-bold m-[5px]">
              <img src={logo} alt="Logo" className='h-[40px] w-[80px]' />
            </Link>
            
            <div className="flex space-x-4">
              <Link to="/" className="hover:bg-primary-600 px-3 py-2 rounded transition-colors">Home</Link>
              <Link to="/tracking" className="hover:bg-primary-600 px-3 py-2 rounded transition-colors">Track Flight</Link>
              
              {user ? (
                <>
                  <Link to="/booking" className="hover:bg-primary-600 px-3 py-2 rounded transition-colors">Book Flight</Link>
                  {isAdmin && (
                    <Link to="/admin" className="hover:bg-primary-600 px-3 py-2 rounded transition-colors">Admin Panel</Link>
                  )}
                  <button 
                    onClick={handleLogout}
                    className="bg-red-600 px-3 py-2 rounded-[10px] hover:bg-red-700 transition-colors"
                  >
                    Logout 
                  </button>
                </>
              ) : (
                <Link to="/login" className="bg-green-600 px-3 py-2 rounded-[10px] hover:bg-green-700 transition-colors">Login</Link>
              )}
            </div>
          </div>
        </div>
      </nav>
    );
  }

  // Sidebar (after scroll)
  return (
    <>
      {/* Sidebar toggle button - Larger size */}
      <button
        onClick={toggleSidebar}
        className="fixed left-6 top-6 z-50 bg-gradient-to-r from-purple-600 to-blue-500 text-white p-4 rounded-full shadow-lg hover:from-purple-700 hover:to-blue-600 transition-all duration-300 z-60 w-16 h-16 flex items-center justify-center"
        aria-label="Open menu"
      >
        <svg 
          className="w-8 h-8" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {sidebarOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar - Positioned on the left */}
      <div className={`fixed top-0 left-0 h-full w-72 bg-gradient-to-b from-purple-600 to-blue-500 text-white shadow-xl z-50 transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6">
          {/* Logo and close button */}
          <div className="mb-8 flex justify-between items-center">
            <Link to="/" onClick={() => setSidebarOpen(false)}>
              <img src={logo} alt="Logo" className='h-[40px] w-[80px]' />
            </Link>
            <button 
              onClick={() => setSidebarOpen(false)}
              className="text-white p-2 rounded-full hover:bg-purple-700 transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation links */}
          <nav className="space-y-4">
            <Link 
              to="/" 
              className="block py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors"
              onClick={() => setSidebarOpen(false)}
            >
              <div className="flex items-center">
                <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span className="text-lg">Home</span>
              </div>
            </Link>

            <Link 
              to="/tracking" 
              className="block py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors"
              onClick={() => setSidebarOpen(false)}
            >
              <div className="flex items-center">
                <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <span className="text-lg">Track Flight</span>
              </div>
            </Link>

            {user && (
              <Link 
                to="/booking" 
                className="block py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors"
                onClick={() => setSidebarOpen(false)}
              >
                <div className="flex items-center">
                  <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                  <span className="text-lg">Book Flight</span>
                </div>
              </Link>
            )}

            {user && isAdmin && (
              <Link 
                to="/admin" 
                className="block py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors"
                onClick={() => setSidebarOpen(false)}
              >
                <div className="flex items-center">
                  <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-lg">Admin Panel</span>
                </div>
              </Link>
            )}

            <div className="pt-4 border-t border-purple-400">
              {user ? (
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center py-3 px-4 rounded-lg bg-red-600 hover:bg-red-700 transition-colors"
                >
                  <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span className="text-lg">Logout</span>
                </button>
              ) : (
                <Link 
                  to="/login" 
                  className="block py-3 px-4 rounded-lg bg-green-600 hover:bg-green-700 transition-colors text-center"
                  onClick={() => setSidebarOpen(false)}
                >
                  <span className="text-lg">Login</span>
                </Link>
              )}
            </div>
          </nav>

          {/* User info - FIXED: Access specific properties of the user object */}
          {user && (
            <div className="mt-8 pt-4 border-t border-purple-400">
              <p className="text-sm text-purple-200">Logged in as:</p>
              {/* Access specific properties instead of the whole object */}
              <p className="font-medium text-lg">{user.name || user.email || 'User'}</p>
              {isAdmin && <span className="text-xs bg-purple-800 px-2 py-1 rounded-full mt-1">Admin</span>}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;