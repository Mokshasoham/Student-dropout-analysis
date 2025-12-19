import React, { useState, useEffect, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import useTranslation from '../hooks/useTranslation';
import { FiFilter, FiX, FiPlus, FiCheck } from 'react-icons/fi';

const FilterBar = ({ onFilterChange, universities = [], years = [] }) => {
  const { t } = useTranslation();
  const { theme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  const [filters, setFilters] = useState({
    universities: [],
    years: [],
    genders: [],
    categories: [],
    areas: [],
  });

  const [isOpen, setIsOpen] = useState(false);
  const [showUniversityDropdown, setShowUniversityDropdown] = useState(false);
  const [showYearDropdown, setShowYearDropdown] = useState(false);
  const [showGenderDropdown, setShowGenderDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showAreaDropdown, setShowAreaDropdown] = useState(false);

  const handleUniversityToggle = (universityName) => {
    const updatedUniversities = filters.universities.includes(universityName)
      ? filters.universities.filter(u => u !== universityName)
      : [...filters.universities, universityName];
    
    setFilters({
      ...filters,
      universities: updatedUniversities,
    });
    setShowUniversityDropdown(false);
  };

  const handleYearToggle = (year) => {
    const updatedYears = filters.years.includes(year)
      ? filters.years.filter(y => y !== year)
      : [...filters.years, year];
    
    setFilters({
      ...filters,
      years: updatedYears,
    });
    setShowYearDropdown(false);
  };

  const handleGenderToggle = (gender) => {
    const updatedGenders = filters.genders.includes(gender)
      ? filters.genders.filter(g => g !== gender)
      : [...filters.genders, gender];
    
    setFilters({
      ...filters,
      genders: updatedGenders,
    });
    setShowGenderDropdown(false);
  };

  const handleCategoryToggle = (category) => {
    const updatedCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    
    setFilters({
      ...filters,
      categories: updatedCategories,
    });
    setShowCategoryDropdown(false);
  };

  const handleAreaToggle = (area) => {
    const updatedAreas = filters.areas.includes(area)
      ? filters.areas.filter(a => a !== area)
      : [...filters.areas, area];
    
    setFilters({
      ...filters,
      areas: updatedAreas,
    });
    setShowAreaDropdown(false);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
  };

  const handleApplyFilters = () => {
    onFilterChange(filters);
  };

  const handleReset = () => {
    const emptyFilters = {
      universities: [],
      years: [],
      genders: [],
      categories: [],
      areas: [],
    };
    setFilters(emptyFilters);
    setShowUniversityDropdown(false);
    setShowYearDropdown(false);
    setShowGenderDropdown(false);
    setShowCategoryDropdown(false);
    setShowAreaDropdown(false);
    onFilterChange(emptyFilters);
  };

  return (
    <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-4 mb-6`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className={`text-lg font-semibold flex items-center gap-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
          <FiFilter /> {t('filters.title')}
        </h2>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-600 hover:text-gray-900"
        >
          {isOpen ? <FiX size={24} /> : <FiFilter size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('filters.universities')}
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setShowUniversityDropdown(!showUniversityDropdown);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-left bg-white flex items-center justify-between hover:bg-gray-50"
              >
                <span className="text-sm">
                  {filters.universities.length === 0
                    ? t('filters.selectUniversities')
                    : `${filters.universities.length} Selected`}
                </span>
                <FiPlus size={18} className={`transform transition ${showUniversityDropdown ? 'rotate-45' : ''}`} />
              </button>
              
              {showUniversityDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-20 max-h-60 overflow-y-auto">
                  {universities.length > 0 ? (
                    universities.map((uni) => (
                      <label
                        key={uni}
                        className="w-full px-4 py-2 hover:bg-blue-50 flex items-center gap-2 border-b last:border-b-0 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={filters.universities.includes(uni)}
                          onChange={() => handleUniversityToggle(uni)}
                          className="w-4 h-4 text-blue-600 rounded cursor-pointer"
                        />
                        <span className="text-sm flex-1">{uni}</span>
                      </label>
                    ))
                  ) : (
                    <div className="px-4 py-2 text-sm text-gray-500">{t('filters.selectUniversities')}</div>
                  )}
                </div>
              )}
            </div>
            
            {filters.universities.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {filters.universities.map(uni => (
                  <span key={uni} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded flex items-center gap-1">
                    {uni.split(' ')[0]}
                    <button
                      type="button"
                      onClick={() => handleUniversityToggle(uni)}
                      className="hover:text-blue-900"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('filters.years')}
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setShowYearDropdown(!showYearDropdown);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-left bg-white flex items-center justify-between hover:bg-gray-50"
              >
                <span className="text-sm">
                  {filters.years.length === 0
                    ? t('filters.selectYears')
                    : `${filters.years.length} Selected`}
                </span>
                <FiPlus size={18} className={`transform transition ${showYearDropdown ? 'rotate-45' : ''}`} />
              </button>
              
              {showYearDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-20 max-h-60 overflow-y-auto">
                  {years.length > 0 ? (
                    years.map((year) => (
                      <label
                        key={year}
                        className="w-full px-4 py-2 hover:bg-blue-50 flex items-center gap-2 border-b last:border-b-0 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={filters.years.includes(year)}
                          onChange={() => handleYearToggle(year)}
                          className="w-4 h-4 text-blue-600 rounded cursor-pointer"
                        />
                        <span className="text-sm flex-1">{year}</span>
                      </label>
                    ))
                  ) : (
                    <div className="px-4 py-2 text-sm text-gray-500">{t('filters.selectYears')}</div>
                  )}
                </div>
              )}
            </div>
            
            {filters.years.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {filters.years.map(year => (
                  <span key={year} className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded flex items-center gap-1">
                    {year}
                    <button
                      type="button"
                      onClick={() => handleYearToggle(year)}
                      className="hover:text-green-900"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('filters.genders')}
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setShowGenderDropdown(!showGenderDropdown);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-left bg-white flex items-center justify-between hover:bg-gray-50"
              >
                <span className="text-sm">
                  {filters.genders.length === 0
                    ? t('filters.allGenders')
                    : `${filters.genders.length} Selected`}
                </span>
                <FiPlus size={18} className={`transform transition ${showGenderDropdown ? 'rotate-45' : ''}`} />
              </button>
              
              {showGenderDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-20 max-h-48 overflow-y-auto">
                  {['Male', 'Female', 'Other'].map((gender) => (
                    <label
                      key={gender}
                      className="w-full px-4 py-2 hover:bg-blue-50 flex items-center gap-2 border-b last:border-b-0 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={filters.genders.includes(gender)}
                        onChange={() => handleGenderToggle(gender)}
                        className="w-4 h-4 text-blue-600 rounded cursor-pointer"
                      />
                      <span className="text-sm flex-1">{gender}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
            
            {filters.genders.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {filters.genders.map(gender => (
                  <span key={gender} className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded flex items-center gap-1">
                    {gender}
                    <button
                      type="button"
                      onClick={() => handleGenderToggle(gender)}
                      className="hover:text-purple-900"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('filters.categories')}
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setShowCategoryDropdown(!showCategoryDropdown);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-left bg-white flex items-center justify-between hover:bg-gray-50"
              >
                <span className="text-sm">
                  {filters.categories.length === 0
                    ? t('filters.allCategories')
                    : `${filters.categories.length} Selected`}
                </span>
                <FiPlus size={18} className={`transform transition ${showCategoryDropdown ? 'rotate-45' : ''}`} />
              </button>
              
              {showCategoryDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-20 max-h-48 overflow-y-auto">
                  {['General', 'OBC', 'SC', 'ST'].map((category) => (
                    <label
                      key={category}
                      className="w-full px-4 py-2 hover:bg-blue-50 flex items-center gap-2 border-b last:border-b-0 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={filters.categories.includes(category)}
                        onChange={() => handleCategoryToggle(category)}
                        className="w-4 h-4 text-blue-600 rounded cursor-pointer"
                      />
                      <span className="text-sm flex-1">{category}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
            
            {filters.categories.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {filters.categories.map(category => (
                  <span key={category} className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded flex items-center gap-1">
                    {category}
                    <button
                      type="button"
                      onClick={() => handleCategoryToggle(category)}
                      className="hover:text-orange-900"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('filters.areas')}
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setShowAreaDropdown(!showAreaDropdown);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-left bg-white flex items-center justify-between hover:bg-gray-50"
              >
                <span className="text-sm">
                  {filters.areas.length === 0
                    ? t('filters.allAreas')
                    : `${filters.areas.length} Selected`}
                </span>
                <FiPlus size={18} className={`transform transition ${showAreaDropdown ? 'rotate-45' : ''}`} />
              </button>
              
              {showAreaDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-20 max-h-48 overflow-y-auto">
                  {['Urban', 'Rural', 'Semi-Urban'].map((area) => (
                    <label
                      key={area}
                      className="w-full px-4 py-2 hover:bg-blue-50 flex items-center gap-2 border-b last:border-b-0 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={filters.areas.includes(area)}
                        onChange={() => handleAreaToggle(area)}
                        className="w-4 h-4 text-blue-600 rounded cursor-pointer"
                      />
                      <span className="text-sm flex-1">{area}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
            
            {filters.areas.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {filters.areas.map(area => (
                  <span key={area} className="text-xs bg-cyan-100 text-cyan-800 px-2 py-1 rounded flex items-center gap-1">
                    {area}
                    <button
                      type="button"
                      onClick={() => handleAreaToggle(area)}
                      className="hover:text-cyan-900"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="md:col-span-2 lg:col-span-5 flex gap-2">
            <button
              onClick={handleApplyFilters}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center justify-center gap-2"
            >
              <FiPlus size={18} /> {t('filters.apply')}
            </button>
            <button
              onClick={handleReset}
              className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 font-medium"
            >
              {t('filters.reset')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBar;
