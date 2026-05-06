import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Explore', path: '/explore' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Join as Seller', path: '/join' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-100 uppercase tracking-widest text-[10px] font-bold">
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-6 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-accent rounded-full transition-transform group-hover:scale-110"></div>
          <span className="text-xl font-bold tracking-tight text-slate-900">Lumina.</span>
        </NavLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `transition-colors hover:text-accent ${
                    isActive ? 'text-accent' : 'text-slate-900/60'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
          <button className="px-6 py-2.5 bg-slate-900 text-white rounded-full text-xs font-semibold hover:bg-accent transition-all">
            Join Platform
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass absolute top-full left-0 right-0 border-b border-white/20 p-4 space-y-4"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block text-lg font-medium text-slate-700 p-2"
            >
              {link.name}
            </NavLink>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
