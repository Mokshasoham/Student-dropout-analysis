import React, { useState, useContext } from 'react';
import { FiSettings, FiSun, FiMoon, FiGlobe, FiCheck } from 'react-icons/fi';
import { ThemeContext } from '../context/ThemeContext';
import { LanguageContext } from '../context/LanguageContext';

const SettingsPage = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { language, setLanguage } = useContext(LanguageContext);
  const [savedMessage, setSavedMessage] = useState(false);

  const handleThemeChange = () => {
    toggleTheme();
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  const t = {
    en: {
      settings: 'Settings',
      managePreferences: 'Manage your application preferences and theme',
      appearance: 'Appearance',
      themeMode: 'Theme Mode',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
      currentTheme: 'Current Theme: ',
      language: 'Language',
      selectLanguage: 'Select Language',
      english: 'English',
      hindi: 'Hindi',
      currentLanguage: 'Current Language: ',
      saved: 'Settings saved successfully!',
      notifications: 'Notifications',
      emailNotifications: 'Email Notifications',
      enabled: 'Enabled',
      disabled: 'Disabled',
      privacy: 'Privacy & Security',
      dataCollection: 'Data Collection',
      agreeToTerms: 'I agree to the terms and conditions',
    },
    hi: {
      settings: 'सेटिंग्स',
      managePreferences: 'अपनी एप्लिकेशन प्राथमिकताएं और थीम प्रबंधित करें',
      appearance: 'दिखावट',
      themeMode: 'थीम मोड',
      lightMode: 'लाइट मोड',
      darkMode: 'डार्क मोड',
      currentTheme: 'वर्तमान थीम: ',
      language: 'भाषा',
      selectLanguage: 'भाषा चुनें',
      english: 'अंग्रेजी',
      hindi: 'हिंदी',
      currentLanguage: 'वर्तमान भाषा: ',
      saved: 'सेटिंग्स सफलतापूर्वक सहेजी गई!',
      notifications: 'सूचनाएं',
      emailNotifications: 'ईमेल सूचनाएं',
      enabled: 'सक्षम',
      disabled: 'अक्षम',
      privacy: 'गोपनीयता और सुरक्षा',
      dataCollection: 'डेटा संग्रह',
      agreeToTerms: 'मैं शर्तों और शर्तों से सहमत हूं',
    },
  };

  const texts = t[language];

  return (
    <div className={`flex-1 p-6 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="mb-6">
        <h2 className={`text-3xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
          {texts.settings}
        </h2>
        <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
          {texts.managePreferences}
        </p>
      </div>

      {/* Success Message */}
      {savedMessage && (
        <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-800 rounded-lg flex items-center gap-2">
          <FiCheck size={20} /> {texts.saved}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Appearance Settings */}
        <div className={`rounded-lg shadow p-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
            <FiSun size={24} /> {texts.appearance}
          </h3>

          <div className="space-y-4">
            {/* Theme Mode */}
            <div>
              <label className={`block text-sm font-medium mb-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {texts.themeMode}
              </label>

              <div className="flex gap-4">
                {/* Light Mode */}
                <button
                  onClick={() => {
                    if (theme !== 'light') handleThemeChange();
                  }}
                  className={`flex-1 px-4 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
                    theme === 'light'
                      ? 'bg-blue-600 text-white ring-2 ring-blue-400'
                      : theme === 'dark'
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <FiSun size={20} /> {texts.lightMode}
                </button>

                {/* Dark Mode */}
                <button
                  onClick={() => {
                    if (theme !== 'dark') handleThemeChange();
                  }}
                  className={`flex-1 px-4 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
                    theme === 'dark'
                      ? 'bg-blue-600 text-white ring-2 ring-blue-400'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <FiMoon size={20} /> {texts.darkMode}
                </button>
              </div>

              <p className={`text-sm mt-3 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {texts.currentTheme} <strong>{theme === 'light' ? texts.lightMode : texts.darkMode}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Language Settings */}
        <div className={`rounded-lg shadow p-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
            <FiGlobe size={24} /> {texts.language}
          </h3>

          <div className="space-y-4">
            {/* Language Selection */}
            <div>
              <label className={`block text-sm font-medium mb-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {texts.selectLanguage}
              </label>

              <div className="flex gap-4">
                {/* English */}
                <button
                  onClick={() => handleLanguageChange('en')}
                  className={`flex-1 px-4 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
                    language === 'en'
                      ? 'bg-blue-600 text-white ring-2 ring-blue-400'
                      : theme === 'dark'
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <FiGlobe size={20} /> {texts.english}
                </button>

                {/* Hindi */}
                <button
                  onClick={() => handleLanguageChange('hi')}
                  className={`flex-1 px-4 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
                    language === 'hi'
                      ? 'bg-blue-600 text-white ring-2 ring-blue-400'
                      : theme === 'dark'
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <FiGlobe size={20} /> {texts.hindi}
                </button>
              </div>

              <p className={`text-sm mt-3 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {texts.currentLanguage} <strong>{language === 'en' ? texts.english : texts.hindi}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className={`rounded-lg shadow p-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
            <FiSettings size={24} /> {texts.notifications}
          </h3>

          <div className="space-y-4">
            <label className={`flex items-center gap-3 cursor-pointer ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
              <span>{texts.emailNotifications}</span>
            </label>
          </div>
        </div>

        {/* Privacy Settings */}
        <div className={`rounded-lg shadow p-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
            <FiSettings size={24} /> {texts.privacy}
          </h3>

          <div className="space-y-4">
            <label className={`flex items-center gap-3 cursor-pointer ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
              <span>{texts.agreeToTerms}</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
