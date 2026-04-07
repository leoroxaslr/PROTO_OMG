import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const navLinks = [
  { label: 'Home', to: '/' },
  {
    label: 'About',
    to: '/about',
    children: [
      { label: 'Our History', to: '/about/history' },
      { label: 'Leadership', to: '/about/leadership' },
      { label: 'Vision & Mission', to: '/about/vision' },
    ],
  },
  {
    label: 'Ministries',
    to: '/ministries',
    children: [
      { label: 'Church Planting', to: '/ministries/church-planting' },
      { label: 'Youth & Young Adults', to: '/ministries/youth' },
      { label: "Women's Ministry", to: '/ministries/women' },
      { label: "Men's Ministry", to: '/ministries/men' },
      { label: 'Missions', to: '/ministries/missions' },
    ],
  },
  { label: 'Events', to: '/events' },
  { label: 'News', to: '/news' },
  { label: 'One Mission Giver', to: '/one-mission-giver', highlight: true },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#1a4548] shadow-lg' : 'bg-[#1a4548]/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <img
              src="https://i0.wp.com/pgcag.com/wp-content/uploads/2025/01/ag-logo.png"
              alt="PGCAG Logo"
              className="h-10 w-auto object-contain"
              crossOrigin="anonymous"
            />
            <div className="hidden sm:block">
              <div className="text-white font-bold text-sm leading-tight">Philippines General Council</div>
              <div className="text-[#ffe2c7] text-xs leading-tight">Assemblies of God</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.children && setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                {link.highlight ? (
                  <Link
                    to={link.to}
                    className="flex items-center gap-1 px-3 py-2 rounded-full bg-[#ffe2c7] text-[#1a4548] text-sm font-semibold hover:bg-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <Link
                    to={link.to}
                    className={`flex items-center gap-1 px-3 py-2 rounded text-sm font-medium transition-colors ${
                      location.pathname === link.to
                        ? 'text-[#ffe2c7]'
                        : 'text-white/90 hover:text-[#ffe2c7]'
                    }`}
                  >
                    {link.label}
                    {link.children && <ChevronDown size={14} />}
                  </Link>
                )}

                {link.children && openDropdown === link.label && (
                  <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-50">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.to}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#1a4548] hover:text-white transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0f2b2d] border-t border-white/10">
          <nav className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <div key={link.label}>
                {link.highlight ? (
                  <Link
                    to={link.to}
                    className="block px-4 py-3 rounded-lg bg-[#ffe2c7] text-[#1a4548] font-semibold text-sm text-center"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <>
                    <Link
                      to={link.to}
                      className="block px-4 py-3 rounded-lg text-white/90 hover:text-[#ffe2c7] hover:bg-white/5 text-sm font-medium transition-colors"
                    >
                      {link.label}
                    </Link>
                    {link.children && (
                      <div className="ml-4 space-y-1">
                        {link.children.map((child) => (
                          <Link
                            key={child.label}
                            to={child.to}
                            className="block px-4 py-2 rounded text-white/60 hover:text-[#ffe2c7] text-sm"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
