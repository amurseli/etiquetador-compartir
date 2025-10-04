import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Menu, X } from 'lucide-react';
import SocialNetworks from './SocialNetworks';
import Logo from './Logo';

const Navbar = ({ routes, onePageNavigation }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    if (onePageNavigation) {
      const handleScroll = () => {
        const scrollPosition = window.scrollY;
        const sections = routes.map(route => document.querySelector(route.path));
        
        sections.forEach((section, index) => {
          if (section) {
            const { offsetTop, offsetHeight } = section;
            if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
              // You might want to add an "active" class to the corresponding nav link here
            }
          }
        });
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [onePageNavigation, routes]);

  const NavLink = ({ to, children, isMobile = false, isOnePage = false }) => {
    const baseClasses = `
      text-black hover:text-primary transition-colors duration-200
      ${isMobile 
        ? 'text-2xl w-full text-left block px-3' 
        : 'text-md px-4 py-1'}
    `;
  
    const handleClick = (e) => {
      setIsMenuOpen(false);
      if (isOnePage) {
        e.preventDefault();
        const element = document.querySelector(to);
        if (element) {
          const navbarHeight = document.querySelector('nav').offsetHeight;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
  
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    };  
  
    return isOnePage ? (
      <a 
        href={to}
        className={baseClasses}
        onClick={handleClick}
      >
        {children}
      </a>
    ) : (
      <Link 
        to={to} 
        className={baseClasses}
        onClick={handleClick}
      >
        {children}
      </Link>
    );
  };

  return (
    <nav className="bg-white border-b border-black fixed top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/">
              <Logo className="h-6 w-auto sm:h-8" />
            </Link>
          </div>
          <div className="hidden sm:flex sm:items-center sm:justify-end sm:flex-1">
            <div className="flex space-x-1 mr-6">
              {routes.map((route) => (
                <NavLink 
                  key={route.path} 
                  to={route.path} 
                  isOnePage={onePageNavigation}
                >
                  {route.name}
                </NavLink>
              ))}
            </div>
            <SocialNetworks color="black" />
          </div>
          <div className="sm:hidden">
            <Button variant="ghost" size="icon" onClick={toggleMenu}>
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 border-b border-black">
            <Link to="/" className="flex-shrink-0" onClick={() => setIsMenuOpen(false)}>
              <Logo className="h-6 w-auto" />
            </Link>
            <Button variant="ghost" size="icon" onClick={toggleMenu}>
              <X className="h-6 w-6" />
            </Button>
          </div>
          <div className="flex flex-col justify-center items-left flex-grow">
            <div className="space-y-1 w-full">
              <p className="p-3"><b>Menú</b></p>
              {routes.map((route) => (
                <NavLink 
                  key={route.path} 
                  to={route.path} 
                  isMobile 
                  isOnePage={onePageNavigation}
                >
                  {route.name}
                </NavLink>
              ))}
            </div>
          </div>
          <div className="p-4 py-8 flex justify-center">
            <SocialNetworks color="black" />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;