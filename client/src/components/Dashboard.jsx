import React, { useState, useEffect, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import StatCard from './StatCard';
import BarChartComponent from './BarChart';
import PieChartComponent from './PieChart';
import LineChartComponent from './LineChart';
import FilterBar from './FilterBar';
import { analyticsService } from '../services/api';
import { FiUsers, FiTrendingDown, FiAlertCircle, FiBook } from 'react-icons/fi';
import useTranslation from '../hooks/useTranslation';
import { yearWiseDropouts, genderWiseDropouts, areaWiseDropouts, universities, sampleDropouts } from '../utils/sampleData';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [universityData, setUniversityData] = useState([]);
  const [genderData, setGenderData] = useState([]);
  const [casteData, setCasteData] = useState([]);
  const [areaData, setAreaData] = useState([]);
  const [trendsData, setTrendsData] = useState([]);
  const [yearData, setYearData] = useState([]);
  const [highRiskData, setHighRiskData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    universities: [],
    years: [],
    genders: [],
    categories: [],
    areas: [],
  });
  const [universityList, setUniversityList] = useState([]);
  const [dropoutsList, setDropoutsList] = useState(sampleDropouts);
  const { t } = useTranslation();
  const { theme } = useContext(ThemeContext);

  // Merge helper: combine sample baseline with local dropouts; local overrides sample on matching key
  const mergeWithSample = (localArr) => {
    if (!Array.isArray(localArr)) return sampleDropouts.slice();
    const base = Array.isArray(sampleDropouts) ? sampleDropouts.slice() : [];
    const map = new Map();
    base.forEach(d => {
      const key = d._id || d.enrollmentId || JSON.stringify(d);
      map.set(key, d);
    });
    localArr.forEach(d => {
      const key = d._id || d.enrollmentId || JSON.stringify(d);
      map.set(key, d);
    });
    return Array.from(map.values());
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  useEffect(() => {
    // Initialize dropoutsList from localStorage if present
    try {
      const raw = localStorage.getItem('dropouts');
      if (raw) {
        try {
          const local = JSON.parse(raw);
          const merged = mergeWithSample(local);
          setDropoutsList(merged);
        } catch (e) {
          setDropoutsList(sampleDropouts);
        }
      }
    } catch (e) {}

    const onUpdated = (e) => {
      try {
        const local = e?.detail || JSON.parse(localStorage.getItem('dropouts') || '[]');
        setDropoutsList(mergeWithSample(local));
      } catch (err) {}
    };

    const onStorage = (e) => {
      if (e.key === 'dropouts') {
        try { setDropoutsList(e.newValue ? mergeWithSample(JSON.parse(e.newValue)) : sampleDropouts); } catch (err) {}
      }
    };

    window.addEventListener('dropoutsUpdated', onUpdated);
    window.addEventListener('storage', onStorage);

    return () => {
      window.removeEventListener('dropoutsUpdated', onUpdated);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, uniRes, genderRes, casteRes, areaRes, trendsRes, riskRes] = await Promise.all([
        analyticsService.getStats(),
        analyticsService.getByUniversity(),
        analyticsService.getByGender(),
        analyticsService.getByCaste(),
        analyticsService.getByArea(),
        analyticsService.getTrends(),
        analyticsService.getHighRiskGroups(),
      ]);

      setStats(statsRes.data);
      setUniversityData(uniRes.data.map(item => ({
        _id: item._id,
        count: item.count,
      })));
      setGenderData(genderRes.data.map(item => ({
        _id: item._id,
        count: item.count,
      })));
      setCasteData(casteRes.data.map(item => ({
        _id: item._id,
        count: item.count,
      })));
      setAreaData(areaRes.data.map(item => ({
        _id: item._id,
        count: item.count,
      })) || areaWiseDropouts.map(item => ({
        _id: item.area,
        count: item.count,
      })));
      setYearData(yearWiseDropouts.map(item => ({
        year: item.year,
        count: item.count,
      })));
      setTrendsData(trendsRes.data.map(item => ({
        year: item._id,
        count: item.count,
      })) || yearWiseDropouts.map(item => ({
        year: item.year,
        count: item.count,
      })));
      setHighRiskData(riskRes.data.slice(0, 10).map(item => ({
        group: `${item._id.university} - ${item._id.gender} - ${item._id.caste}`,
        dropouts: item.count,
      })));
      setUniversityList(universities);

      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Use sample data on error
      setYearData(yearWiseDropouts);
      setAreaData(areaWiseDropouts.map(item => ({
        _id: item.area,
        count: item.count,
      })));
      setUniversityList(universities);
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    console.log('🔄 Filters changed:', {
      universities: newFilters.universities,
      years: newFilters.years,
      genders: newFilters.genders,
      categories: newFilters.categories,
      areas: newFilters.areas,
    });
    setFilters(newFilters);
  };

  // Apply filters to all data based on merged dropouts list (sample + local)
  const getFilteredData = () => {
    const merged = mergeWithSample(dropoutsList);
    let filteredDropouts = (merged && merged.length > 0) ? merged : sampleDropouts;

    // Apply all active filters
    console.log('📊 Starting with total dropouts:', filteredDropouts.length);
    
    // Handle multiple universities
    if (filters.universities && Array.isArray(filters.universities) && filters.universities.length > 0) {
      console.log('🏫 Filtering by universities:', filters.universities);
      filteredDropouts = filteredDropouts.filter(d => filters.universities.includes(d.university));
      console.log('   After uni filter:', filteredDropouts.length);
    }
    
    // Handle multiple years
    if (filters.years && Array.isArray(filters.years) && filters.years.length > 0) {
      console.log('📅 Filtering by years:', filters.years);
      filteredDropouts = filteredDropouts.filter(d => filters.years.includes(d.dropoutYear));
      console.log('   After year filter:', filteredDropouts.length);
    }
    
    // Single year for backward compatibility
    if (filters.year && !filters.years) {
      const yearNum = parseInt(filters.year);
      if (!isNaN(yearNum)) {
        filteredDropouts = filteredDropouts.filter(d => d.dropoutYear === yearNum);
      }
    }
    
    if (filters.genders && filters.genders.length > 0) {
      console.log('👥 Filtering by genders:', filters.genders);
      filteredDropouts = filteredDropouts.filter(d => filters.genders.includes(d.gender));
      console.log('   After gender filter:', filteredDropouts.length);
    }
    
    if (filters.categories && filters.categories.length > 0) {
      console.log('🏷️ Filtering by categories:', filters.categories);
      filteredDropouts = filteredDropouts.filter(d => filters.categories.includes(d.caste));
      console.log('   After category filter:', filteredDropouts.length);
    }
    
    if (filters.areas && filters.areas.length > 0) {
      console.log('📍 Filtering by areas:', filters.areas);
      filteredDropouts = filteredDropouts.filter(d => filters.areas.includes(d.area));
      console.log('   After area filter:', filteredDropouts.length);
    }

    // Calculate aggregated data from filtered dropouts
    const filteredStats = {
      totalDropouts: filteredDropouts.length,
    };

    // Group by university
    const uniMap = {};
    filteredDropouts.forEach(d => {
      uniMap[d.university] = (uniMap[d.university] || 0) + 1;
    });
    const filteredUniversityData = Object.entries(uniMap).map(([name, count]) => ({
      _id: name,
      count: count,
    }));

    // Group by gender
    const genderMap = {};
    filteredDropouts.forEach(d => {
      genderMap[d.gender] = (genderMap[d.gender] || 0) + 1;
    });
    const filteredGenderData = Object.entries(genderMap).map(([name, count]) => ({
      _id: name,
      count: count,
    }));

    // Group by caste
    const casteMap = {};
    filteredDropouts.forEach(d => {
      casteMap[d.caste] = (casteMap[d.caste] || 0) + 1;
    });
    const filteredCasteData = Object.entries(casteMap).map(([name, count]) => ({
      _id: name,
      count: count,
    }));

    // Group by area - always include all three area types
    const areaMap = { 'Urban': 0, 'Rural': 0, 'Semi-Urban': 0 };
    filteredDropouts.forEach(d => {
      areaMap[d.area] = (areaMap[d.area] || 0) + 1;
    });
    const filteredAreaData = Object.entries(areaMap).map(([name, count]) => ({
      _id: name,
      count: count,
    }));

    // Group by year
    const yearMap = {};
    filteredDropouts.forEach(d => {
      yearMap[d.dropoutYear] = (yearMap[d.dropoutYear] || 0) + 1;
    });
    const filteredYearData = Object.entries(yearMap)
      .map(([year, count]) => ({
        year: parseInt(year),
        count: count,
      }))
      .sort((a, b) => a.year - b.year);

    // Filter universities list
    let filteredUniversities = universityList;
    if (filters.universities && filters.universities.length > 0) {
      filteredUniversities = universityList.filter(u => filters.universities.includes(u.name));
    } else if (filters.university) {
      filteredUniversities = universityList.filter(u => u.name === filters.university);
    }

    // Always return filtered data, even if empty
    const result = {
      stats: filteredStats,
      universityData: filteredUniversityData,
      genderData: filteredGenderData,
      casteData: filteredCasteData,
      areaData: filteredAreaData,
      yearData: filteredYearData,
      trendsData: filteredYearData,
      universityList: filteredUniversities,
      highRiskData: highRiskData,
    };
    
    console.log('✅ Filtered data result:', {
      totalDropouts: result.stats.totalDropouts,
      universitiesCount: result.universityData.length,
      gendersCount: result.genderData.length,
      categoriesCount: result.casteData.length,
      areasCount: result.areaData.length,
      yearsCount: result.yearData.length,
      universityDetails: result.universityData,
      genderDetails: result.genderData,
      categoryDetails: result.casteData,
      areaDetails: result.areaData,
      yearDetails: result.yearData,
    });
    return result;
  };

  const filteredDataSet = getFilteredData();
  const hasActiveFilters = filters.universities?.length > 0 || filters.years?.length > 0 || filters.genders?.length > 0 || filters.categories?.length > 0 || filters.areas?.length > 0 || filters.year;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className={`text-3xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>{t('dashboard.overviewTitle')}</h2>
        <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>{t('dashboard.overviewSubtitle')}</p>
      </div>

      <FilterBar 
        onFilterChange={handleFilterChange} 
        universities={universityList.length > 0 ? universityList.map(u => u.name) : universityData.map(u => u._id)}
        years={yearWiseDropouts.map(item => item.year).sort((a, b) => b - a)}
      />

      {hasActiveFilters && (
        <div className={`mb-4 p-4 ${theme === 'dark' ? 'bg-blue-900 border-blue-700' : 'bg-blue-50 border-blue-200'} border rounded-lg`}>
          <p className={`text-sm ${theme === 'dark' ? 'text-blue-300' : 'text-blue-800'}`}>
            <strong>Filters Applied:</strong> {
              Object.entries(filters)
                .filter(([, v]) => Array.isArray(v) ? v.length > 0 : v)
                .map(([k, v]) => {
                  const displayValue = Array.isArray(v) ? v.join(', ') : v;
                  return `${k}: ${displayValue}`;
                })
                .join(' • ')
            }
          </p>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title={t('dashboard.stats.totalDropouts')} value={filteredDataSet.stats.totalDropouts} icon="📉" color="red" />
        <StatCard title={t('dashboard.stats.universities')} value={filteredDataSet.universityList.length} icon="🏫" color="blue" />
        <StatCard title={t('dashboard.stats.highRiskGroups')} value={filteredDataSet.highRiskData.length} icon="⚠️" color="orange" />
        <StatCard title={t('dashboard.stats.dropoutRate')} value={(((filteredDataSet.stats.totalDropouts || 0) / 1000) * 100).toFixed(2) + '%'} icon="📊" color="green" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <BarChartComponent
          data={filteredDataSet.universityData.slice(0, 10)}
          dataKey="count"
          xAxisKey="_id"
          title={t('dashboard.charts.dropoutsByUniversity')}
        />
        <PieChartComponent
          data={filteredDataSet.genderData.length > 0 ? filteredDataSet.genderData : genderData}
          dataKey="count"
          nameKey="_id"
          title={t('dashboard.charts.dropoutsByGender')}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <PieChartComponent
          data={filteredDataSet.casteData.length > 0 ? filteredDataSet.casteData : casteData}
          dataKey="count"
          nameKey="_id"
          title={t('dashboard.charts.dropoutsByCaste')}
        />
        <PieChartComponent
          data={filteredDataSet.areaData}
          dataKey="count"
          nameKey="_id"
          title={t('dashboard.charts.dropoutsByArea')}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <LineChartComponent
          data={filteredDataSet.trendsData.length > 0 ? filteredDataSet.trendsData : trendsData}
          dataKey="count"
          xAxisKey="year"
          title={t('dashboard.charts.trends')}
        />
        <BarChartComponent
          data={filteredDataSet.yearData.length > 0 ? filteredDataSet.yearData : yearData}
          dataKey="count"
          xAxisKey="year"
          title={t('dashboard.charts.yearWise')}
        />
      </div>

      <div className="mb-6">
        <BarChartComponent
          data={filteredDataSet.areaData}
          dataKey="count"
          xAxisKey="_id"
          title={t('dashboard.charts.areaWise')}
        />
      </div>

      {/* Universities Overview */}
      <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6 mb-6`}>
        <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-gray-100' : 'text-gray-900'}`}>
          <FiBook className={theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} /> {t('dashboard.charts.universitiesOverview')}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={`${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'} border-b`}>
              <tr>
                <th className={`px-6 py-3 text-left text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>University</th>
                <th className={`px-6 py-3 text-left text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Location</th>
                <th className={`px-6 py-3 text-left text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Students Enrolled</th>
                <th className={`px-6 py-3 text-left text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Dropouts</th>
                <th className={`px-6 py-3 text-left text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Dropout Rate (%)</th>
              </tr>
            </thead>
            <tbody>
              {filteredDataSet.universityList.map((uni, idx) => (
                <tr key={idx} className={`border-b ${theme === 'dark' ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'}`}>
                  <td className={`px-6 py-4 text-sm font-medium ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>{uni.name}</td>
                  <td className={`px-6 py-4 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{uni.location}</td>
                  <td className={`px-6 py-4 text-sm ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>{uni.studentsEnrolled}</td>
                  <td className={`px-6 py-4 text-sm font-semibold ${theme === 'dark' ? 'text-red-400' : 'text-red-600'}`}>
                    {
                      // compute count from aggregated filtered data if available
                      (() => {
                        const map = new Map((filteredDataSet.universityData || []).map(u => [u._id, u.count]));
                        return map.get(uni.name) ?? uni.dropouts ?? 0;
                      })()
                    }
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {
                      (() => {
                        const map = new Map((filteredDataSet.universityData || []).map(u => [u._id, u.count]));
                        const computed = map.get(uni.name) ?? uni.dropouts ?? 0;
                        const rate = uni.studentsEnrolled ? (computed / uni.studentsEnrolled) * 100 : (uni.dropoutRate || 0);
                        const cls = rate > 2.3 ? 'bg-red-600' : rate > 1.9 ? 'bg-orange-600' : 'bg-green-600';
                        return (
                          <span className={`px-3 py-1 rounded-full text-white text-xs font-semibold ${cls}`}>
                            {rate.toFixed(2)}%
                          </span>
                        );
                      })()
                    }
                  </td>
                </tr>
              ))}
              {filteredDataSet.universityList.length === 0 && (
                <tr>
                  <td colSpan="5" className={`px-6 py-4 text-center text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                    No data available for selected filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* High Risk Groups Table */}
      <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>
        <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-gray-100' : 'text-gray-900'}`}>
          <FiAlertCircle className={theme === 'dark' ? 'text-red-400' : 'text-red-600'} /> High-Risk Dropout Groups
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={`${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'} border-b`}>
              <tr>
                <th className={`px-6 py-3 text-left text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Group</th>
                <th className={`px-6 py-3 text-left text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Dropouts</th>
                <th className={`px-6 py-3 text-left text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Risk Level</th>
              </tr>
            </thead>
            <tbody>
              {filteredDataSet.highRiskData.map((row, idx) => (
                <tr key={idx} className={`border-b ${theme === 'dark' ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'}`}>
                  <td className={`px-6 py-4 text-sm ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>{row.group}</td>
                  <td className={`px-6 py-4 text-sm font-semibold ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>{row.dropouts}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-3 py-1 rounded-full text-white text-xs font-semibold ${
                      row.dropouts > 50 ? 'bg-red-600' : row.dropouts > 20 ? 'bg-orange-600' : 'bg-yellow-600'
                    }`}>
                      {row.dropouts > 50 ? 'Critical' : row.dropouts > 20 ? 'High' : 'Medium'}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredDataSet.highRiskData.length === 0 && (
                <tr>
                  <td colSpan="3" className={`px-6 py-4 text-center text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                    No high-risk groups for selected filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
