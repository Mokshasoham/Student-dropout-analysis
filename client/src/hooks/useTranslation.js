import { useContext, useCallback } from 'react';
import translations from '../i18n/translations';
import { LanguageContext } from '../context/LanguageContext';

const useTranslation = () => {
  const { language } = useContext(LanguageContext);
  const t = useCallback((path, fallback) => {
    if (!path) return fallback || '';
    const parts = path.split('.');
    let cur = translations[language] || translations['en'];
    for (let p of parts) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, p)) {
        cur = cur[p];
      } else {
        return fallback || path;
      }
    }
    return cur;
  }, [language]);

  return { t, language };
};

export default useTranslation;
