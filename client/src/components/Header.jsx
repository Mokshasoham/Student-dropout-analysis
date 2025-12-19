import React, { useState, useEffect, useContext, useRef } from 'react';
import { FiLogOut, FiMenu, FiBell, FiSearch, FiSun, FiMoon, FiChevronDown } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import { LanguageContext } from '../context/LanguageContext';
import useTranslation from '../hooks/useTranslation';

const Header = ({ userName: propUserName, onLogout, onToggleSidebar }) => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { language, setLanguage } = useContext(LanguageContext);
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [userName, setUserName] = useState(propUserName || 'User');
  const profileRef = useRef();

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const u = JSON.parse(raw);
        setUserName(u.name || propUserName || 'User');
      }
    } catch (e) {}
  }, [propUserName]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    if (onLogout) onLogout();
    navigate('/login');
  };

  const handleProfile = () => { setProfileOpen(!profileOpen); };

  const handleLanguageChange = (lng) => { setLanguage(lng); };

  const goProfile = () => { navigate('/profile'); setProfileOpen(false); };
  const goSettings = () => { navigate('/settings'); setProfileOpen(false); };

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-4">
            <button
              className="inline-flex items-center p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              onClick={() => {
                const next = !mobileOpen;
                setMobileOpen(next);
                try { if (onToggleSidebar) onToggleSidebar(next); } catch (err) {}
                try { window.dispatchEvent(new CustomEvent('toggleSidebar', { detail: { open: next } })); } catch (e) {}
              }}
              aria-label="Toggle menu"
            >
              <FiMenu className="text-gray-700 dark:text-gray-200" />
            </button>

            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/') }>
              <div className="flex items-center justify-center w-10 h-10 rounded-md bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-lg font-bold">SD</div>
                <div className="hidden sm:block">
                <div className="text-gray-900 dark:text-gray-100 font-semibold">{t('header.title')}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{t('header.subtitle')}</div>
              </div>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center px-2">
            <div className="max-w-lg w-full lg:max-w-xl">
              <label htmlFor="search" className="sr-only">Search</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiSearch className="text-gray-400" />
                </div>
                <input
                  id="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t('header.searchPlaceholder')}
                  className="block w-full bg-gray-50 dark:bg-gray-800 border border-transparent rounded-full py-2 pl-10 pr-4 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              onClick={() => setNotifOpen(!notifOpen)}
              aria-label={t('header.notifications')}
            >
              <FiBell className="text-gray-700 dark:text-gray-200" />
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-medium leading-none text-white bg-red-600 rounded-full">3</span>
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <FiSun className="text-yellow-400" /> : <FiMoon className="text-gray-700" />}
            </button>

            <div className="hidden sm:flex items-center gap-2">
              <select
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="bg-transparent text-sm text-gray-700 dark:text-gray-200 border border-transparent focus:outline-none"
                aria-label="Language"
              >
                <option value="en">EN</option>
                <option value="hi">हिन्दी</option>
              </select>
            </div>

            <div className="relative" ref={profileRef}>
              <button
                onClick={handleProfile}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                aria-haspopup="true"
                aria-expanded={profileOpen}
              >
                <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=4F46E5&color=fff`} alt="avatar" className="w-8 h-8 rounded-full" />
                <div className="hidden sm:flex flex-col items-start text-left">
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{userName}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">Admin</span>
                </div>
                <FiChevronDown className="text-gray-600 dark:text-gray-300" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md shadow-lg z-30 py-1">
                  <button onClick={goProfile} className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800">Profile</button>
                  <button onClick={goSettings} className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800">Settings</button>
                  <div className="border-t border-gray-100 dark:border-gray-800" />
                  <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 dark:hover:bg-gray-800">Logout</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sliding area for search/actions when menu is open */}
      {mobileOpen && (
        <div className="sm:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
          <div className="px-4 py-3">
            <div className="mb-2">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={language === 'hi' ? 'खोजें...' : 'Search...'}
                className="w-full rounded-full bg-gray-50 dark:bg-gray-800 px-4 py-2 text-sm focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setNotifOpen(!notifOpen)} className="flex-1 px-3 py-2 rounded-md bg-gray-100 dark:bg-gray-800">Notifications</button>
              <button onClick={toggleTheme} className="px-3 py-2 rounded-md bg-gray-100 dark:bg-gray-800">Theme</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
