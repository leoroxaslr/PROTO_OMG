import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);
const YoutubeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);
const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-[#0f2b2d] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="https://i0.wp.com/pgcag.com/wp-content/uploads/2025/01/ag-logo.png"
                alt="PGCAG Logo"
                className="h-14 w-auto object-contain"
                crossOrigin="anonymous"
              />
            </div>
            <p className="text-white font-semibold text-base mb-1">Philippines General Council</p>
            <p className="text-[#ffe2c7] text-sm mb-4">Assemblies of God</p>
            <p className="text-white/60 text-sm leading-relaxed">
              Empowering churches across the Philippines through Spirit-empowered ministry and missional living.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-white/50 hover:text-[#ffe2c7] transition-colors" aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a href="#" className="text-white/50 hover:text-[#ffe2c7] transition-colors" aria-label="YouTube">
                <YoutubeIcon />
              </a>
              <a href="#" className="text-white/50 hover:text-[#ffe2c7] transition-colors" aria-label="Instagram">
                <InstagramIcon />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#ffe2c7] font-semibold text-sm uppercase tracking-wider mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'About PGCAG', to: '/about' },
                { label: 'Our Ministries', to: '/ministries' },
                { label: 'Events & Convention', to: '/events' },
                { label: 'Latest News', to: '/news' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-white/60 hover:text-[#ffe2c7] text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ministries */}
          <div>
            <h4 className="text-[#ffe2c7] font-semibold text-sm uppercase tracking-wider mb-5">Ministries</h4>
            <ul className="space-y-3">
              {[
                { label: 'Church Planting', to: '/ministries/church-planting' },
                { label: 'Youth & Young Adults', to: '/ministries/youth' },
                { label: "Women's Ministry", to: '/ministries/women' },
                { label: "Men's Ministry", to: '/ministries/men' },
                { label: 'World Missions', to: '/ministries/missions' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-white/60 hover:text-[#ffe2c7] text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#ffe2c7] font-semibold text-sm uppercase tracking-wider mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <MapPin size={16} className="text-[#ffe2c7] flex-shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">
                  PGCAG National Office, Philippines
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone size={16} className="text-[#ffe2c7] flex-shrink-0" />
                <span className="text-white/60 text-sm">+63 (2) 8XXX-XXXX</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail size={16} className="text-[#ffe2c7] flex-shrink-0" />
                <a href="mailto:info@pgcag.com" className="text-white/60 hover:text-[#ffe2c7] text-sm transition-colors">
                  info@pgcag.com
                </a>
              </li>
            </ul>

            <div className="mt-6 p-4 bg-[#1a4548] rounded-lg">
              <p className="text-[#ffe2c7] text-xs font-semibold mb-1">One Mission Giver</p>
              <p className="text-white/60 text-xs mb-3">Support the mission. Track the impact.</p>
              <Link
                to="/one-mission-giver"
                className="block text-center text-xs bg-[#ffe2c7] text-[#1a4548] font-semibold py-2 px-4 rounded hover:bg-white transition-colors"
              >
                View Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Philippines General Council of the Assemblies of God. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link to="/privacy" className="text-white/40 hover:text-white/70 text-xs transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-white/40 hover:text-white/70 text-xs transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
