
import  { useState } from 'react';
import { NavLink } from 'react-router';
import { useDispatch,useSelector } from 'react-redux';
import {logoutUser} from '../authSlicer';


// logo and code with me 
const Logo = () => (
  <div className="flex items-center space-x-2">
    <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
    </svg>
    <span className="text-2xl font-bold text-white">My Platform</span>
  </div>
);

const NavLinks = () => (
  <nav className="hidden md:flex items-center space-x-6">
    {['Problems', 'DSA Visualizer', 'DSA', 'Interview Prep'].map((item) => (
      // <a key={item} href="#" className="text-gray-300 hover:text-white transition-colors duration-300 font-medium">
      //   {item}
      // </a>
      <NavLink key={item} to={item.toLowerCase()} className="text-gray-300 hover:text-white transition-colors duration-300 font-medium">{item}</NavLink>
    ))}
  </nav>
);


const Header = ({ isLoggedIn, onToggleLogin }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
  dispatch(logoutUser())
}

  return (
    <header className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-sm shadow-md shadow-indigo-500/10">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Logo />
          <div className="hidden md:flex flex-1 justify-center">
            <NavLinks />
          </div>

          <div className="flex-none gap-4">
          <div className="dropdown dropdown-end">
            <div tabIndex={0} className="btn btn-ghost">
              {user?.firstName}
            </div>
            <ul className="mt-3 p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
              <li><button onClick={handleLogout}>Logout</button></li>
            </ul>
          </div>
          </div>
         
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300 hover:text-white focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
              </svg>
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden mt-4">
            <nav className="flex flex-col space-y-4">
              {['Problems', 'DSA Visualizer', 'DSA', 'Interview Prep'].map((item) => (
                // <a key={item} href="#" className="text-gray-300 hover:text-white transition-colors duration-300 font-medium">
                //   {item}
                // </a>
                <NavLink key={item} to={item.toLowerCase()} className="text-gray-300 hover:text-white transition-colors duration-300 font-medium">{item}</NavLink>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;