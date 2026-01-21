import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo2 from '../assets/logo2.png';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', to: '/' },
    { name: 'À propos', to: '/about' },
    { name: 'Contact', to: '/contact' }
  ];

  const servicesLinks = [
    { name: 'SEO & Référencement', to: '/services/seo', gradient: 'from-blue-500 to-cyan-500' },
    { name: 'Social Media Marketing', to: '/services/social-media', gradient: 'from-purple-500 to-pink-500' },
    { name: 'Design & Branding', to: '/services/design-branding', gradient: 'from-orange-500 to-red-500' },
    { name: 'Publicité en Ligne', to: '/services/publicite', gradient: 'from-green-500 to-teal-500' }
  ];

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 bg-white ${
      isScrolled ? 'shadow-lg' : 'shadow-md'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center group ml-4">
            <img 
              src={logo2} 
              alt="MarketiQ" 
              className="h-20 w-auto transform group-hover:scale-105 transition-transform duration-300"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                className={`font-medium transition-colors hover:text-primary ${
                  location.pathname === link.to ? 'text-primary' : 'text-gray-700'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsServicesDropdownOpen(true)}
              onMouseLeave={() => setIsServicesDropdownOpen(false)}
            >
              <Link
                to="/services"
                className={`font-medium transition-colors hover:text-primary flex items-center gap-1 ${
                  location.pathname.includes('/services') ? 'text-primary' : 'text-gray-700'
                }`}
              >
                Services
                <svg className={`w-4 h-4 transition-transform ${isServicesDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              
              {/* Dropdown Menu */}
              <div className={`absolute top-full left-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 transition-all duration-300 ${
                isServicesDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'
              }`}>
                <div className="p-4">
                  <Link
                    to="/services"
                    className="block text-sm font-semibold text-gray-800 mb-3 hover:text-primary transition-colors"
                  >
                    Tous nos services →
                  </Link>
                  <div className="space-y-2">
                    {servicesLinks.map((service) => (
                      <Link
                        key={service.name}
                        to={service.to}
                        className="block p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${service.gradient} group-hover:scale-125 transition-transform`}></div>
                          <span className="text-sm font-medium text-gray-700 group-hover:text-primary">{service.name}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Link
              to="/contact"
              className="bg-gradient-to-r from-primary to-cyan-400 text-dark font-bold px-6 py-3 rounded-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Démarrer un projet
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 text-dark"
          >
            <span className={`w-6 h-0.5 bg-current transition-transform ${
              isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
            }`}></span>
            <span className={`w-6 h-0.5 bg-current transition-opacity ${
              isMobileMenuOpen ? 'opacity-0' : ''
            }`}></span>
            <span className={`w-6 h-0.5 bg-current transition-transform ${
              isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'max-h-96 pb-6' : 'max-h-0'
        }`}>
          <div className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-medium py-2 transition-colors hover:text-primary ${
                  location.pathname === link.to ? 'text-primary' : 'text-gray-700'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Mobile Services */}
            <div className="py-2">
              <Link
                to="/services"
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-medium text-gray-700 hover:text-primary transition-colors"
              >
                Services
              </Link>
              <div className="ml-4 mt-2 space-y-2">
                {servicesLinks.map((service) => (
                  <Link
                    key={service.name}
                    to={service.to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-sm text-gray-600 hover:text-primary transition-colors"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-gradient-to-r from-primary to-cyan-400 text-dark font-bold px-6 py-3 rounded-lg hover:shadow-xl transition-all duration-300 text-center"
            >
              Démarrer un projet
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;