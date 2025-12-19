import React, { useState, useEffect, useContext } from 'react';
import { FiPlus, FiTrash2, FiLoader } from 'react-icons/fi';
import { ThemeContext } from '../context/ThemeContext';
import { dropoutService } from '../services/api';
import FilterBar from '../components/FilterBar';
import useTranslation from '../hooks/useTranslation';

const DroppoutsPage = () => {
  const [dropouts, setDropouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    enrollmentId: '',
    dropoutDate: '',
    dropoutSemester: 1,
    dropoutYear: new Date().getFullYear(),
    reason: 'Personal',
    university: '',
    college: '',
    gender: 'Male',
    caste: 'General',
    area: 'Urban',
  });
  const [filters, setFilters] = useState({});
  const { t } = useTranslation();
  const { theme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  useEffect(() => {
    // Prefer localStorage 'dropouts' for persistence across navigation
    const raw = localStorage.getItem('dropouts');
    if (raw) {
      try {
        setDropouts(JSON.parse(raw));
        setLoading(false);
        // attempt background sync from server but do not overwrite local data
        dropoutService
          .getAllDropouts(filters)
          .then((res) => {
            const serverList = res.data.dropouts || [];
            if (serverList.length > 0 && (!raw || JSON.parse(raw).length === 0)) {
              try {
                localStorage.setItem('dropouts', JSON.stringify(serverList));
              } catch (e) {}
              setDropouts(serverList);
            }
          })
          .catch(() => {});
        return;
      } catch (e) {
        // fall through to fetch from API
      }
    }

    fetchDropouts();
  }, [filters]);

  const fetchDropouts = async () => {
    try {
      setLoading(true);
      const response = await dropoutService.getAllDropouts(filters);
      const serverDropouts = response.data.dropouts || [];
      if (serverDropouts.length > 0) {
        try {
          localStorage.setItem('dropouts', JSON.stringify(serverDropouts));
        } catch (e) {}
        setDropouts(serverDropouts);
      } else {
        // If server returned empty, fall back to any existing localStorage
        const raw = localStorage.getItem('dropouts');
        if (raw) {
          setDropouts(JSON.parse(raw));
        } else {
          // Do not auto-seed dropouts. Keep list empty until user provides data or server returns data.
          setDropouts([]);
        }
      }
    } catch (error) {
      console.warn('API fetch failed, falling back to localStorage:', error?.message || error);
      try {
        const raw = localStorage.getItem('dropouts');
        if (raw) {
          setDropouts(JSON.parse(raw));
        } else {
          setDropouts([]);
        }
      } catch (e) {
        console.error('Error reading local dropouts:', e);
        setDropouts([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await dropoutService.createDropout(formData);
      const created = res.data?.dropout || { ...formData, _id: `srv_${Date.now()}` };
      try {
        const raw = localStorage.getItem('dropouts');
        const list = raw ? JSON.parse(raw) : [];
        list.unshift(created);
        localStorage.setItem('dropouts', JSON.stringify(list));
        setDropouts(list);
      
        // notify other components in same window
        try { window.dispatchEvent(new CustomEvent('dropoutsUpdated', { detail: list })); } catch (e) {}
      } catch (e) {}
      setFormData({
        enrollmentId: '',
        dropoutDate: '',
        dropoutSemester: 1,
        dropoutYear: new Date().getFullYear(),
        reason: 'Personal',
        university: '',
        college: '',
        gender: 'Male',
        caste: 'General',
        area: 'Urban',
      });
      setShowForm(false);
      fetchDropouts();
    } catch (error) {
      console.warn('API create failed, falling back to localStorage add:', error?.message || error);
      try {
        const raw = localStorage.getItem('dropouts');
        const list = raw ? JSON.parse(raw) : [];
        const newDropout = { ...formData, _id: `local_${Date.now()}` };
        list.unshift(newDropout);
        localStorage.setItem('dropouts', JSON.stringify(list));
        setFormData({
          enrollmentId: '',
          dropoutDate: '',
          dropoutSemester: 1,
          dropoutYear: new Date().getFullYear(),
          reason: 'Personal',
          university: '',
          college: '',
          gender: 'Male',
          caste: 'General',
          area: 'Urban',
        });
        setShowForm(false);
        setDropouts(list);
        try { window.dispatchEvent(new CustomEvent('dropoutsUpdated', { detail: list })); } catch (e) {}
      } catch (e) {
        console.error('Error saving dropout locally:', e);
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this dropout record?')) {
      try {
        await dropoutService.deleteDropout(id);
        // remove from localStorage as well
        try {
          const raw = localStorage.getItem('dropouts');
          const list = raw ? JSON.parse(raw) : [];
          const updated = list.filter(d => d._id !== id && d.enrollmentId !== id);
          localStorage.setItem('dropouts', JSON.stringify(updated));
          setDropouts(updated);
          try { window.dispatchEvent(new CustomEvent('dropoutsUpdated', { detail: updated })); } catch (e) {}
        } catch (e) {}
        fetchDropouts();
      } catch (error) {
        console.warn('API delete failed, falling back to localStorage remove:', error?.message || error);
        try {
          const raw = localStorage.getItem('dropouts');
          const list = raw ? JSON.parse(raw) : [];
          const updated = list.filter(d => d._id !== id && d.enrollmentId !== id);
          localStorage.setItem('dropouts', JSON.stringify(updated));
          setDropouts(updated);
          try { window.dispatchEvent(new CustomEvent('dropoutsUpdated', { detail: updated })); } catch (e) {}
        } catch (e) {
          console.error('Error deleting dropout locally:', e);
        }
      }
    }
  };

  // Apply filters to dropouts list
  const applyFiltersToDropouts = (dropoutList) => {
    if (!filters || Object.keys(filters).length === 0) {
      return dropoutList;
    }

    return dropoutList.filter((d) => {
      if (filters.universities && Array.isArray(filters.universities) && filters.universities.length > 0) {
        if (!filters.universities.includes(d.university)) return false;
      }

      if (filters.genders && Array.isArray(filters.genders) && filters.genders.length > 0) {
        if (!filters.genders.includes(d.gender)) return false;
      }

      if (filters.categories && Array.isArray(filters.categories) && filters.categories.length > 0) {
        if (!filters.categories.includes(d.caste)) return false;
      }

      if (filters.areas && Array.isArray(filters.areas) && filters.areas.length > 0) {
        if (!filters.areas.includes(d.area)) return false;
      }

      return true;
    });
  };

  const filteredDropouts = applyFiltersToDropouts(dropouts);

  return (
    <div className={`flex-1 p-6 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>{t('dropouts.title')}</h2>
          <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>{t('dropouts.subtitle')}</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
        >
          <FiPlus /> {t('dropouts.add')}
        </button>
      </div>

      <FilterBar onFilterChange={setFilters} />

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">Add New Dropout Record</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Enrollment ID"
              value={formData.enrollmentId}
              onChange={(e) => setFormData({ ...formData, enrollmentId: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="date"
              value={formData.dropoutDate}
              onChange={(e) => setFormData({ ...formData, dropoutDate: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="number"
              placeholder="Semester"
              value={formData.dropoutSemester}
              onChange={(e) => setFormData({ ...formData, dropoutSemester: parseInt(e.target.value) })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="Year"
              value={formData.dropoutYear}
              onChange={(e) => setFormData({ ...formData, dropoutYear: parseInt(e.target.value) })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Financial">Financial</option>
              <option value="Academic">Academic</option>
              <option value="Personal">Personal</option>
              <option value="Health">Health</option>
              <option value="Family">Family</option>
              <option value="Other">Other</option>
            </select>
            <input
              type="text"
              placeholder="University"
              value={formData.university}
              onChange={(e) => setFormData({ ...formData, university: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              placeholder="College"
              value={formData.college}
              onChange={(e) => setFormData({ ...formData, college: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <select
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            <select
              value={formData.caste}
              onChange={(e) => setFormData({ ...formData, caste: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="General">General</option>
              <option value="OBC">OBC</option>
              <option value="SC">SC</option>
              <option value="ST">ST</option>
            </select>
            <select
              value={formData.area}
              onChange={(e) => setFormData({ ...formData, area: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Urban">Urban</option>
              <option value="Rural">Rural</option>
              <option value="Semi-Urban">Semi-Urban</option>
            </select>
            <button
              type="submit"
              className="md:col-span-2 lg:col-span-3 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition"
            >
              Submit
            </button>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <FiLoader className="animate-spin text-blue-600 text-4xl" />
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Enrollment ID</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">University</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Dropout Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Reason</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Gender</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Category</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDropouts.length > 0 ? (
                filteredDropouts.map((dropout) => (
                  <tr key={dropout._id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-800">{dropout.enrollmentId}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{dropout.university}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(dropout.dropoutDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{dropout.reason}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{dropout.gender}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{dropout.caste}</td>
                    <td className="px-6 py-4 text-sm">
                      <button
                        onClick={() => handleDelete(dropout._id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-6 py-8 text-center text-gray-500">
                    {dropouts.length > 0 ? 'No dropout records match the selected filters' : 'No dropout records found'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DroppoutsPage;
