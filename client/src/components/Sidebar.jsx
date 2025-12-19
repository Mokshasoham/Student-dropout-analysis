import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiBarChart2, FiUsers, FiTrendingDown, FiUser, FiSettings, FiX } from 'react-icons/fi';
import useTranslation from '../hooks/useTranslation';
import { ThemeContext } from '../context/ThemeContext';

const Sidebar = ({ visible, onClose }) => {
  const location = useLocation();
  const { t } = useTranslation();
  const { theme } = useContext(ThemeContext);

  const menuItems = [
    { icon: <FiHome />, label: t('nav.dashboard'), path: '/' },
    { icon: <FiBarChart2 />, label: t('nav.analytics'), path: '/analytics' },
    { icon: <FiUsers />, label: t('nav.students'), path: '/students' },
    { icon: <FiTrendingDown />, label: t('nav.dropouts'), path: '/dropouts' },
  ];

  const userMenuItems = [
    { icon: <FiUser />, label: t('nav.profile'), path: '/profile' },
    { icon: <FiSettings />, label: t('nav.settings'), path: '/settings' },
  ];

  const isActive = (path) => {
    if (location.pathname === path) {
      return theme === 'dark' ? 'bg-blue-900 text-blue-400 border-r-4 border-blue-400' : 'bg-blue-100 text-blue-600 border-r-4 border-blue-600';
    }
    return theme === 'dark' ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-100';
  };
  const [open, setOpen] = useState(false);

  // sync controlled prop when provided
  useEffect(() => {
    if (typeof visible !== 'undefined') setOpen(Boolean(visible));
  }, [visible]);

  useEffect(() => {
    const onToggle = (e) => {
      try {
        if (e && e.detail && typeof e.detail.open !== 'undefined') {
          setOpen(Boolean(e.detail.open));
        } else {
          setOpen(prev => !prev);
        }
      } catch (err) {
        setOpen(prev => !prev);
      }
    };
    window.addEventListener('toggleSidebar', onToggle);
    return () => window.removeEventListener('toggleSidebar', onToggle);
  }, []);

    const handleClose = () => {
      if (onClose) onClose();
      else setOpen(false);
    };

    return (
    <>
      {/* Desktop sidebar (slides left when hidden) */}
      <aside className={`${theme === 'dark' ? 'bg-gray-900 border-gray-800' : 'bg-white'} shadow-md w-64 hidden md:flex flex-col transform transition-transform duration-300 border-r ${open ? 'translate-x-0' : '-translate-x-64'}`}>
        <nav className="p-4 space-y-2 flex-1">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive(item.path)}`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* User Menu Items at Bottom */}
        <div className={`border-t ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'} p-4 space-y-2`}>
          {userMenuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive(item.path)}`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black opacity-40" onClick={handleClose} />
          <div className={`relative w-64 h-full ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'} shadow-xl`}>
            <div className={`flex items-center justify-between p-4 border-b ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
              <div className={`text-lg font-semibold ${theme === 'dark' ? 'text-gray-100' : 'text-gray-900'}`}>{t('nav.dashboard')}</div>
              <button className={`p-2 rounded-md ${theme === 'dark' ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-100'}`} onClick={handleClose} aria-label="Close sidebar">
                <FiX />
              </button>
            </div>
            <nav className="p-4 space-y-2">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={handleClose}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive(item.path)}`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
            </nav>
            <div className="border-t p-4">
              {userMenuItems.map((item) => (
                <Link key={item.path} to={item.path} onClick={handleClose} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive(item.path)}`}>
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
