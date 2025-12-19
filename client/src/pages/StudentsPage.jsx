import React, { useState, useEffect, useContext } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiLoader } from 'react-icons/fi';
import { ThemeContext } from '../context/ThemeContext';
import { studentService } from '../services/api';
import FilterBar from '../components/FilterBar';
import useTranslation from '../hooks/useTranslation';

const StudentsPage = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    enrollmentId: '',
    name: '',
    email: '',
    gender: 'Male',
    caste: 'General',
    university: '',
    college: '',
    course: '',
    area: 'Urban',
  });
  const [filters, setFilters] = useState({});
  const { t } = useTranslation();
  const { theme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  useEffect(() => {
    // Always prefer localStorage-stored students for persistence across navigation.
    const raw = localStorage.getItem('students');
    if (raw) {
      try {
        setStudents(JSON.parse(raw));
        setLoading(false);
        // still attempt to sync in background but do not overwrite local data
        studentService.getAllStudents(filters).then(res => {
          const serverList = res.data.students || [];
          if (serverList.length > 0 && (!raw || JSON.parse(raw).length === 0)) {
            // if local was empty, seed from server
            localStorage.setItem('students', JSON.stringify(serverList));
            setStudents(serverList);
          }
        }).catch(() => {});
        return;
      } catch (e) {
        // fall through to fetch from API
      }
    }

    fetchStudents();
  }, [filters]);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await studentService.getAllStudents(filters);
      // if server returns students, persist to localStorage so UI stays consistent
      const serverStudents = response.data.students || [];
      if (serverStudents.length > 0) {
        try { localStorage.setItem('students', JSON.stringify(serverStudents)); } catch(e) {}
        setStudents(serverStudents);
      } else {
        // if server returned empty, seed localStorage with demo students (if none exist)
        const raw = localStorage.getItem('students');
        if (raw) {
          setStudents(JSON.parse(raw));
        } else {
          const seed = [
            { _id: 's1', enrollmentId: 'S1001', name: 'Aisha Khan', email: 'aisha.khan@example.com', gender: 'Female', caste: 'General', university: 'Mumbai University', college: 'St. Xaviers', course: 'BSc', area: 'Urban' },
            { _id: 's2', enrollmentId: 'S1002', name: 'Rohit Sharma', email: 'rohit.sharma@example.com', gender: 'Male', caste: 'OBC', university: 'Delhi University', college: 'Hindu College', course: 'BA', area: 'Urban' },
            { _id: 's3', enrollmentId: 'S1003', name: 'Priya Singh', email: 'priya.singh@example.com', gender: 'Female', caste: 'SC', university: 'IIT Delhi', college: 'IIT Delhi', course: 'BTech', area: 'Urban' },
            { _id: 's4', enrollmentId: 'S1004', name: 'Manoj Kumar', email: 'manoj.kumar@example.com', gender: 'Male', caste: 'General', university: 'Banaras Hindu University', college: 'BHU', course: 'MSc', area: 'Semi-Urban' },
            { _id: 's5', enrollmentId: 'S1005', name: 'Geeta Devi', email: 'geeta.devi@example.com', gender: 'Female', caste: 'ST', university: 'Madras University', college: 'Chennai College', course: 'BA', area: 'Rural' },
            { _id: 's6', enrollmentId: 'S1006', name: 'Vikram Patel', email: 'vikram.patel@example.com', gender: 'Male', caste: 'General', university: 'Bombay University', college: 'VJTI', course: 'BE', area: 'Urban' },
            { _id: 's7', enrollmentId: 'S1007', name: 'Neha Gupta', email: 'neha.gupta@example.com', gender: 'Female', caste: 'OBC', university: 'Anna University', college: 'CEG', course: 'BTech', area: 'Urban' },
            { _id: 's8', enrollmentId: 'S1008', name: 'Arjun Nair', email: 'arjun.nair@example.com', gender: 'Male', caste: 'General', university: 'Bangalore University', college: 'PESIT', course: 'CSE', area: 'Urban' },
            { _id: 's9', enrollmentId: 'S1009', name: 'Shreya Das', email: 'shreya.das@example.com', gender: 'Female', caste: 'SC', university: 'Calcutta University', college: 'St. Xaviers Calcutta', course: 'BSc', area: 'Urban' },
            { _id: 's10', enrollmentId: 'S1010', name: 'Karan Reddy', email: 'karan.reddy@example.com', gender: 'Male', caste: 'OBC', university: 'Osmania University', college: 'IIIT Hyderabad', course: 'BTech', area: 'Semi-Urban' },
            { _id: 's11', enrollmentId: 'S1011', name: 'Divya Rao', email: 'divya.rao@example.com', gender: 'Female', caste: 'General', university: 'Pune University', college: 'Fergusson', course: 'BA', area: 'Urban' },
            { _id: 's12', enrollmentId: 'S1012', name: 'Sanjay Verma', email: 'sanjay.verma@example.com', gender: 'Male', caste: 'ST', university: 'Lucknow University', college: 'La Martiniere', course: 'BSc', area: 'Semi-Urban' },
            { _id: 's13', enrollmentId: 'S1013', name: 'Anjali Misra', email: 'anjali.misra@example.com', gender: 'Female', caste: 'General', university: 'Jawaharlal Nehru University', college: 'JNU', course: 'MA', area: 'Urban' },
            { _id: 's14', enrollmentId: 'S1014', name: 'Rishab Tiwari', email: 'rishab.tiwari@example.com', gender: 'Other', caste: 'OBC', university: 'Banaras Hindu University', college: 'BHU', course: 'BSc', area: 'Rural' },
            { _id: 's15', enrollmentId: 'S1015', name: 'Pooja Sharma', email: 'pooja.sharma@example.com', gender: 'Female', caste: 'SC', university: 'Madras University', college: 'IIT Madras', course: 'BE', area: 'Urban' },
            { _id: 's16', enrollmentId: 'S1016', name: 'Nikhil Desai', email: 'nikhil.desai@example.com', gender: 'Male', caste: 'General', university: 'Mumbai University', college: 'Elphinstone', course: 'BCom', area: 'Urban' },
            { _id: 's17', enrollmentId: 'S1017', name: 'Megha Singh', email: 'megha.singh@example.com', gender: 'Female', caste: 'General', university: 'Delhi University', college: 'Miranda House', course: 'BA', area: 'Urban' },
          ];
          try { localStorage.setItem('students', JSON.stringify(seed)); } catch(e) {}
          setStudents(seed);
        }
      }
    } catch (error) {
      console.warn('API fetch failed, falling back to localStorage:', error?.message || error);
      // Fallback: use localStorage 'students' key; seed sample data if empty
      try {
        const raw = localStorage.getItem('students');
        if (!raw) {
          const seed = [
            { _id: 's1', enrollmentId: 'S1001', name: 'Aisha Khan', email: 'aisha.khan@example.com', gender: 'Female', caste: 'General', university: 'Mumbai University', college: 'St. Xaviers', course: 'BSc', area: 'Urban' },
            { _id: 's2', enrollmentId: 'S1002', name: 'Rohit Sharma', email: 'rohit.sharma@example.com', gender: 'Male', caste: 'OBC', university: 'Delhi University', college: 'Hindu College', course: 'BA', area: 'Urban' },
            { _id: 's3', enrollmentId: 'S1003', name: 'Priya Singh', email: 'priya.singh@example.com', gender: 'Female', caste: 'SC', university: 'IIT Delhi', college: 'IIT Delhi', course: 'BTech', area: 'Urban' },
            { _id: 's4', enrollmentId: 'S1004', name: 'Manoj Kumar', email: 'manoj.kumar@example.com', gender: 'Male', caste: 'General', university: 'Banaras Hindu University', college: 'BHU', course: 'MSc', area: 'Semi-Urban' },
            { _id: 's5', enrollmentId: 'S1005', name: 'Geeta Devi', email: 'geeta.devi@example.com', gender: 'Female', caste: 'ST', university: 'Madras University', college: 'Chennai College', course: 'BA', area: 'Rural' },
            { _id: 's6', enrollmentId: 'S1006', name: 'Vikram Patel', email: 'vikram.patel@example.com', gender: 'Male', caste: 'General', university: 'Bombay University', college: 'VJTI', course: 'BE', area: 'Urban' },
            { _id: 's7', enrollmentId: 'S1007', name: 'Neha Gupta', email: 'neha.gupta@example.com', gender: 'Female', caste: 'OBC', university: 'Anna University', college: 'CEG', course: 'BTech', area: 'Urban' },
            { _id: 's8', enrollmentId: 'S1008', name: 'Arjun Nair', email: 'arjun.nair@example.com', gender: 'Male', caste: 'General', university: 'Bangalore University', college: 'PESIT', course: 'CSE', area: 'Urban' },
            { _id: 's9', enrollmentId: 'S1009', name: 'Shreya Das', email: 'shreya.das@example.com', gender: 'Female', caste: 'SC', university: 'Calcutta University', college: 'St. Xaviers Calcutta', course: 'BSc', area: 'Urban' },
            { _id: 's10', enrollmentId: 'S1010', name: 'Karan Reddy', email: 'karan.reddy@example.com', gender: 'Male', caste: 'OBC', university: 'Osmania University', college: 'IIIT Hyderabad', course: 'BTech', area: 'Semi-Urban' },
            { _id: 's11', enrollmentId: 'S1011', name: 'Divya Rao', email: 'divya.rao@example.com', gender: 'Female', caste: 'General', university: 'Pune University', college: 'Fergusson', course: 'BA', area: 'Urban' },
            { _id: 's12', enrollmentId: 'S1012', name: 'Sanjay Verma', email: 'sanjay.verma@example.com', gender: 'Male', caste: 'ST', university: 'Lucknow University', college: 'La Martiniere', course: 'BSc', area: 'Semi-Urban' },
            { _id: 's13', enrollmentId: 'S1013', name: 'Anjali Misra', email: 'anjali.misra@example.com', gender: 'Female', caste: 'General', university: 'Jawaharlal Nehru University', college: 'JNU', course: 'MA', area: 'Urban' },
            { _id: 's14', enrollmentId: 'S1014', name: 'Rishab Tiwari', email: 'rishab.tiwari@example.com', gender: 'Other', caste: 'OBC', university: 'Banaras Hindu University', college: 'BHU', course: 'BSc', area: 'Rural' },
            { _id: 's15', enrollmentId: 'S1015', name: 'Pooja Sharma', email: 'pooja.sharma@example.com', gender: 'Female', caste: 'SC', university: 'Madras University', college: 'IIT Madras', course: 'BE', area: 'Urban' },
            { _id: 's16', enrollmentId: 'S1016', name: 'Nikhil Desai', email: 'nikhil.desai@example.com', gender: 'Male', caste: 'General', university: 'Mumbai University', college: 'Elphinstone', course: 'BCom', area: 'Urban' },
            { _id: 's17', enrollmentId: 'S1017', name: 'Megha Singh', email: 'megha.singh@example.com', gender: 'Female', caste: 'General', university: 'Delhi University', college: 'Miranda House', course: 'BA', area: 'Urban' },
          ];
          localStorage.setItem('students', JSON.stringify(seed));
          setStudents(seed);
        } else {
          setStudents(JSON.parse(raw));
        }
      } catch (e) {
        console.error('Error reading local students:', e);
        setStudents([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await studentService.createStudent(formData);
      // If API succeeded, add returned student to localStorage and UI
      const created = res.data?.student || { ...formData, _id: `srv_${Date.now()}` };
      try {
        const raw = localStorage.getItem('students');
        const list = raw ? JSON.parse(raw) : [];
        list.unshift(created);
        localStorage.setItem('students', JSON.stringify(list));
        setStudents(list);
      } catch (e) {}
      setFormData({
        enrollmentId: '',
        name: '',
        email: '',
        gender: 'Male',
        caste: 'General',
        university: '',
        college: '',
        course: '',
        area: 'Urban',
      });
      setShowForm(false);
      fetchStudents();
    } catch (error) {
      console.warn('API create failed, falling back to localStorage add:', error?.message || error);
      try {
        const raw = localStorage.getItem('students');
        const list = raw ? JSON.parse(raw) : [];
        const newStudent = { ...formData, _id: `local_${Date.now()}` };
        list.unshift(newStudent);
        localStorage.setItem('students', JSON.stringify(list));
        setFormData({
          enrollmentId: '',
          name: '',
          email: '',
          gender: 'Male',
          caste: 'General',
          university: '',
          college: '',
          course: '',
          area: 'Urban',
        });
        setShowForm(false);
        setStudents(list);
      } catch (e) {
        console.error('Error saving student locally:', e);
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await studentService.deleteStudent(id);
        // remove from localStorage as well
        try {
          const raw = localStorage.getItem('students');
          const list = raw ? JSON.parse(raw) : [];
          const updated = list.filter(s => s._id !== id && s.enrollmentId !== id);
          localStorage.setItem('students', JSON.stringify(updated));
          setStudents(updated);
        } catch (e) {}
        fetchStudents();
      } catch (error) {
        console.warn('API delete failed, falling back to localStorage remove:', error?.message || error);
        try {
          const raw = localStorage.getItem('students');
          const list = raw ? JSON.parse(raw) : [];
          const updated = list.filter(s => s._id !== id && s.enrollmentId !== id);
          localStorage.setItem('students', JSON.stringify(updated));
          setStudents(updated);
        } catch (e) {
          console.error('Error deleting student locally:', e);
        }
      }
    }
  };

  // Apply filters to students list
  const applyFiltersToStudents = (studentList) => {
    if (!filters || Object.keys(filters).length === 0) {
      return studentList;
    }

    return studentList.filter(student => {
      // Filter by universities
      if (filters.universities && Array.isArray(filters.universities) && filters.universities.length > 0) {
        if (!filters.universities.includes(student.university)) {
          return false;
        }
      }

      // Filter by genders
      if (filters.genders && Array.isArray(filters.genders) && filters.genders.length > 0) {
        if (!filters.genders.includes(student.gender)) {
          return false;
        }
      }

      // Filter by categories (caste)
      if (filters.categories && Array.isArray(filters.categories) && filters.categories.length > 0) {
        if (!filters.categories.includes(student.caste)) {
          return false;
        }
      }

      // Filter by areas
      if (filters.areas && Array.isArray(filters.areas) && filters.areas.length > 0) {
        if (!filters.areas.includes(student.area)) {
          return false;
        }
      }

      return true;
    });
  };

  // Get filtered students for display
  const filteredStudents = applyFiltersToStudents(students);

  return (
    <div className="flex-1 p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>{t('students.title')}</h2>
          <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>{t('students.subtitle')}</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
        >
          <FiPlus /> {t('students.add')}
        </button>
      </div>

      <FilterBar onFilterChange={setFilters} />

      {showForm && (
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6 mb-6`}>
          <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Add New Student</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Enrollment ID"
              value={formData.enrollmentId}
              onChange={(e) => setFormData({ ...formData, enrollmentId: e.target.value })}
              className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              required
            />
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
            <input
              type="text"
              placeholder="Course"
              value={formData.course}
              onChange={(e) => setFormData({ ...formData, course: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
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
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow overflow-hidden`}>
          <table className="w-full">
            <thead className={`${isDark ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'} border-b`}>
              <tr>
                <th className={`px-6 py-3 text-left text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>ID</th>
                <th className={`px-6 py-3 text-left text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Name</th>
                <th className={`px-6 py-3 text-left text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Email</th>
                <th className={`px-6 py-3 text-left text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>University</th>
                <th className={`px-6 py-3 text-left text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Actions</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student._id} className={`border-b ${isDark ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'}`}>
                    <td className={`px-6 py-4 text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>{student.name}</td>
                    <td className={`px-6 py-4 text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{student.email}</td>
                    <td className={`px-6 py-4 text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{student.university}</td>
                    <td className={`px-6 py-4 text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{student.gender}</td>
                    <td className={`px-6 py-4 text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{student.caste}</td>
                    <td className="px-6 py-4 text-sm flex gap-2">
                      <button className="text-blue-600 hover:text-blue-800">
                        <FiEdit2 />
                      </button>
                      <button
                        onClick={() => handleDelete(student._id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                    {students.length > 0 ? 'No students match the selected filters' : 'No students found'}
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

export default StudentsPage;
