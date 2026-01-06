import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Accueil', path: '/' },
    { name: 'Qui sommes-nous', path: '/qui-sommes-nous' },
    { name: 'Coaching & Tarifs', path: '/coaching-tarifs' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0F172A] border-b border-[#E5E7EB]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Gremaud Movement
            </span>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm transition-colors ${
                  isActive(item.path)
                    ? 'text-[#D4AF37]'
                    : 'text-[#F8FAFC] hover:text-[#D4AF37]'
                }`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/rendez-vous"
              className="px-6 py-2.5 bg-[#D4AF37] text-[#0F172A] font-medium rounded-lg hover:bg-[#D4AF37]/90 transition-all"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Prendre rendez-vous
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-[#E5E7EB]/10">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3 text-sm transition-colors ${
                  isActive(item.path)
                    ? 'text-[#D4AF37]'
                    : 'text-[#F8FAFC] hover:text-[#D4AF37]'
                }`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/rendez-vous"
              onClick={() => setMobileMenuOpen(false)}
              className="block mt-4 px-6 py-2.5 bg-[#D4AF37] text-[#0F172A] font-medium rounded-lg text-center hover:bg-[#D4AF37]/90 transition-all"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Prendre rendez-vous
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}