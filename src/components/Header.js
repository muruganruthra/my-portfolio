import { Bars3Icon } from '@heroicons/react/24/solid';
import { useState } from 'react';
import TOMimg from '../assets/Logo.png';
import './Header.css';

export default function Header() {
  const [toggleMenu, setToggleMenu] = useState(false);

  return (
    <header className="fixed w-full bg-primary bg-opacity-70 backdrop-filter backdrop-blur-lg text-white z-10 shadow-lg">
      <div className="flex justify-between px-5 py-2">
        {/* Logo */}
        <a href="#">
          <img src={TOMimg} alt="TOM Logo" className="h-8 w-8" />
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex justify-center space-x-4">
          <ul className="flex">
            {['About', 'Skills', 'Certifications', 'Projects', 'Contact'].map((text) => (
              <li key={text}>
                <a
                  href={`#${text.toLowerCase()}`}
                  className="navbar-item py-2 px-4 transition-all duration-300 transform"
                >
                  {text}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu */}
        {toggleMenu && (
          <nav className="absolute w-full md:hidden bg-primary bg-opacity-70 backdrop-filter backdrop-blur-lg text-center z-10">
            <ul
              onClick={() => setToggleMenu(!toggleMenu)}
              className="flex flex-col items-center space-y-4 py-4"
            >
              {['About', 'Skills', 'Certifications', 'Projects', 'Contact'].map((text) => (
                <li key={text}>
                  <a
                    href={`#${text.toLowerCase()}`}
                    className="navbar-item py-2 px-4 transition-all duration-300 transform"
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Mobile Toggle Button */}
        <div className="flex justify-center py-4 md:hidden">
          <button
            onClick={() => setToggleMenu(!toggleMenu)}
            className="bg-orange-500 hover:bg-sky-500 text-white p-2 rounded-full"
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
}