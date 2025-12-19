import React, { useState, useMemo, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import BarChartComponent from '../components/BarChart';
import PieChartComponent from '../components/PieChart';
import LineChartComponent from '../components/LineChart';
import { FiFilter, FiTrendingUp, FiUsers, FiBook, FiMapPin } from 'react-icons/fi';
import { sampleDropouts, universities, yearWiseDropouts } from '../utils/sampleData';

const AnalyticsPage = () => {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === 'dark';
  const [selectedYear, setSelectedYear] = useState('');
  const [filteredData, setFilteredData] = useState([]);

  // Get all unique years
  const allYears = [...new Set(sampleDropouts.map(d => d.dropoutYear))].sort((a, b) => b - a);

  // Apply year filter
  const dropoutData = useMemo(() => {
    if (selectedYear) {
      return sampleDropouts.filter(d => d.dropoutYear === parseInt(selectedYear));
    }
    return sampleDropouts;
  }, [selectedYear]);

  // Universities Performance Analysis
  const getUniversitiesPerformance = () => {
    const perfMap = {};
    universities.forEach(uni => {
      const uniDropouts = dropoutData.filter(d => d.university === uni.name).length;
      const completionRate = ((uni.studentsEnrolled - uniDropouts) / uni.studentsEnrolled * 100);
      perfMap[uni.name] = {
        name: uni.name,
        completion: parseFloat(completionRate.toFixed(2)),
        dropout: uniDropouts,
        enrolled: uni.studentsEnrolled,
      };
    });
    return Object.values(perfMap);
  };

  // Gender Disparity Analysis
  const getGenderDisparity = () => {
    const genderMap = {};
    dropoutData.forEach(d => {
      if (!genderMap[d.gender]) {
        genderMap[d.gender] = { dropouts: 0, percentage: 0 };
      }
      genderMap[d.gender].dropouts += 1;
    });
    
    const total = dropoutData.length || 1;
    Object.keys(genderMap).forEach(gender => {
      genderMap[gender].percentage = parseFloat((genderMap[gender].dropouts / total * 100).toFixed(2));
    });
    
    return Object.entries(genderMap).map(([gender, data]) => ({
      _id: gender,
      count: data.dropouts,
      percentage: data.percentage,
    }));
  };

  // Social Trends by Caste
  const getSocialTrendsCaste = () => {
    const casteMap = {};
    dropoutData.forEach(d => {
      casteMap[d.caste] = (casteMap[d.caste] || 0) + 1;
    });
    return Object.entries(casteMap).map(([caste, count]) => ({
      _id: caste,
      count: count,
    }));
  };

  // Area-wise Social Trends
  const getSocialTrendsArea = () => {
    const areaMap = {};
    dropoutData.forEach(d => {
      areaMap[d.area] = (areaMap[d.area] || 0) + 1;
    });
    return Object.entries(areaMap).map(([area, count]) => ({
      _id: area,
      count: count,
    }));
  };

  // Region-wise Distribution
  const getRegionTrends = () => {
    const regionMap = {};
    dropoutData.forEach(d => {
      regionMap[d.region] = (regionMap[d.region] || 0) + 1;
    });
    return Object.entries(regionMap)
      .map(([region, count]) => ({
        name: region,
        value: count,
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  };

  // Dropout Reasons Distribution
  const getDropoutReasons = () => {
    const reasonMap = {};
    dropoutData.forEach(d => {
      reasonMap[d.reason] = (reasonMap[d.reason] || 0) + 1;
    });
    return Object.entries(reasonMap).map(([reason, count]) => ({
      _id: reason,
      count: count,
    }));
  };

  // Student Journey - Semester-wise
  const getStudentJourneySemester = () => {
    const semesterMap = {};
    dropoutData.forEach(d => {
      semesterMap[d.dropoutSemester] = (semesterMap[d.dropoutSemester] || 0) + 1;
    });
    return Object.entries(semesterMap)
      .map(([semester, count]) => ({
        semester: parseInt(semester),
        count: count,
      }))
      .sort((a, b) => a.semester - b.semester);
  };

  // University vs Dropout Performance
  const getUniversityVsDropouts = () => {
    const univData = {};
    universities.slice(0, 10).forEach(uni => {
      const uniDropouts = dropoutData.filter(d => d.university === uni.name).length;
      univData[uni.name] = uniDropouts;
    });
    return Object.entries(univData).map(([name, count]) => ({
      _id: name,
      count: count,
    }));
  };

  // Gender-wise Semester Performance
  const getGenderSemesterTrend = () => {
    const genderSemData = {};
    dropoutData.forEach(d => {
      const key = `${d.gender}-${d.dropoutSemester}`;
      genderSemData[key] = (genderSemData[key] || 0) + 1;
    });
    
    const maleData = [], femaleData = [];
    for (let sem = 1; sem <= 6; sem++) {
      maleData.push({ semester: sem, count: genderSemData[`Male-${sem}`] || 0 });
      femaleData.push({ semester: sem, count: genderSemData[`Female-${sem}`] || 0 });
    }
    return { male: maleData, female: femaleData };
  };

  const uniPerformance = getUniversitiesPerformance();
  const genderDisparity = getGenderDisparity();
  const socialCaste = getSocialTrendsCaste();
  const socialArea = getSocialTrendsArea();
  const regionTrends = getRegionTrends();
  const dropoutReasons = getDropoutReasons();
  const semesterJourney = getStudentJourneySemester();
  const univVsDropouts = getUniversityVsDropouts();
  const genderSemesterData = getGenderSemesterTrend();

  return (
    <div className={`flex-1 p-6 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="mb-6">
        <h1 className={`text-4xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>Advanced Analytics</h1>
        <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>Comprehensive analysis of student dropouts, performance, and trends</p>
      </div>

      {/* Year Filter */}
      <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-4 mb-6`}>
        <div className="flex items-center gap-4">
          <FiFilter className={isDark ? 'text-blue-400' : 'text-blue-600'} size={24} />
          <div className="flex-1">
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Filter by Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
            >
              <option value="">All Years (2000-2024)</option>
              {allYears.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
          {selectedYear && (
            <div className={isDark ? 'bg-blue-900 px-4 py-2 rounded-lg' : 'bg-blue-100 px-4 py-2 rounded-lg'}>
              <p className={`text-sm ${isDark ? 'text-blue-300' : 'text-blue-800'}`}><strong>Year {selectedYear}:</strong> {dropoutData.length} dropouts</p>
            </div>
          )}
        </div>
      </div>

      {/* Universities Performance Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <FiBook className={isDark ? 'text-blue-400' : 'text-blue-600'} size={28} />
          <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>Universities Performance Analysis</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BarChartComponent
            data={uniPerformance.slice(0, 10)}
            dataKey="completion"
            xAxisKey="name"
            title="Completion Rates by University (%)"
          />
          <BarChartComponent
            data={univVsDropouts}
            dataKey="count"
            xAxisKey="_id"
            title="Total Dropouts by University"
          />
        </div>

        {/* Performance Table */}
        <div className="bg-white rounded-lg shadow p-6 mt-6">
          <h3 className="text-lg font-semibold mb-4">University Performance Metrics</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">University</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Enrolled</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Dropouts</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Completion Rate</th>
                </tr>
              </thead>
              <tbody>
                {uniPerformance.slice(0, 8).map((uni, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">{uni.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{uni.enrolled}</td>
                    <td className="px-6 py-4 text-sm text-red-600 font-semibold">{uni.dropout}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-white text-xs font-semibold ${
                        uni.completion > 97 ? 'bg-green-600' : uni.completion > 95 ? 'bg-blue-600' : 'bg-orange-600'
                      }`}>
                        {uni.completion}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Gender Disparity Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <FiUsers className="text-purple-600" size={28} />
          <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>Gender Disparity Analysis</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PieChartComponent
            data={genderDisparity}
            dataKey="count"
            nameKey="_id"
            title="Dropout Distribution by Gender"
          />
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4">Gender-wise Breakdown</h3>
            <div className="space-y-4">
              {genderDisparity.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">{item._id}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-2 bg-gray-200 rounded-full">
                      <div
                        className="h-full bg-blue-600 rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-800 w-12 text-right">{item.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Social Trends Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <FiMapPin className="text-green-600" size={28} />
          <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>Social Trends & Demographics</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PieChartComponent
            data={socialCaste}
            dataKey="count"
            nameKey="_id"
            title="Dropouts by Caste/Category"
          />
          <PieChartComponent
            data={socialArea}
            dataKey="count"
            nameKey="_id"
            title="Dropouts by Area Type"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <BarChartComponent
            data={regionTrends}
            dataKey="value"
            xAxisKey="name"
            title="Top Regions with Dropouts"
          />
          <BarChartComponent
            data={dropoutReasons}
            dataKey="count"
            xAxisKey="_id"
            title="Dropout Reasons Distribution"
          />
        </div>
      </div>

      {/* Student Journey Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <FiTrendingUp className="text-orange-600" size={28} />
          <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>Student Journey Analysis</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <LineChartComponent
            data={semesterJourney}
            dataKey="count"
            xAxisKey="semester"
            title="Semester-wise Dropout Pattern"
          />
          <BarChartComponent
            data={semesterJourney}
            dataKey="count"
            xAxisKey="semester"
            title="Dropouts by Semester of Study"
          />
        </div>

        {/* Student Journey Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Early Dropouts (Sem 1-2)</h3>
            <p className="text-3xl font-bold text-red-600">
              {semesterJourney.slice(0, 2).reduce((sum, item) => sum + item.count, 0)}
            </p>
            <p className="text-sm text-gray-600 mt-2">Within first year</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Mid Dropouts (Sem 3-4)</h3>
            <p className="text-3xl font-bold text-orange-600">
              {semesterJourney.slice(2, 4).reduce((sum, item) => sum + item.count, 0)}
            </p>
            <p className="text-sm text-gray-600 mt-2">During mid-course</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Late Dropouts (Sem 5-6)</h3>
            <p className="text-3xl font-bold text-yellow-600">
              {semesterJourney.slice(4, 6).reduce((sum, item) => sum + item.count, 0)}
            </p>
            <p className="text-sm text-gray-600 mt-2">Near completion</p>
          </div>
        </div>
      </div>

      {/* Gender Performance Across Semesters */}
      <div className="mb-8">
        <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>Gender Performance Over Semesters</h2>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <LineChartComponent
              data={genderSemesterData.male}
              dataKey="count"
              xAxisKey="semester"
              title="Male Students - Dropout by Semester"
            />
            <LineChartComponent
              data={genderSemesterData.female}
              dataKey="count"
              xAxisKey="semester"
              title="Female Students - Dropout by Semester"
            />
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg shadow p-6">
        <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>Summary Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-4">
            <p className="text-sm text-gray-600">Total Dropouts</p>
            <p className="text-3xl font-bold text-blue-600">{dropoutData.length}</p>
          </div>
          <div className="bg-white rounded-lg p-4">
            <p className="text-sm text-gray-600">Universities Affected</p>
            <p className="text-3xl font-bold text-purple-600">{new Set(dropoutData.map(d => d.university)).size}</p>
          </div>
          <div className="bg-white rounded-lg p-4">
            <p className="text-sm text-gray-600">Avg Dropout Semester</p>
            <p className="text-3xl font-bold text-green-600">
              {(dropoutData.reduce((sum, d) => sum + d.dropoutSemester, 0) / (dropoutData.length || 1)).toFixed(1)}
            </p>
          </div>
          <div className="bg-white rounded-lg p-4">
            <p className="text-sm text-gray-600">Top Dropout Reason</p>
            <p className="text-xl font-bold text-orange-600">
              {dropoutReasons.length > 0 ? dropoutReasons.sort((a, b) => b.count - a.count)[0]._id : 'N/A'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
