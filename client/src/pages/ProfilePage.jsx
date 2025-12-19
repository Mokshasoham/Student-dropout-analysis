import React, { useState, useContext } from 'react';
import { FiUser, FiMail, FiPhone, FiMapPin, FiEdit2, FiSave, FiX } from 'react-icons/fi';
import { ThemeContext } from '../context/ThemeContext';

const ProfilePage = () => {
  const { theme } = useContext(ThemeContext);
  const [isEditing, setIsEditing] = useState(false);

  // Initialize profile from localStorage user if available
  const storedUser = (() => {
    try {
      const u = localStorage.getItem('user');
      return u ? JSON.parse(u) : null;
    } catch (e) {
      return null;
    }
  })();

  const initialProfile = storedUser
    ? {
        name: storedUser.name || storedUser.fullName || 'User',
        email: storedUser.email || '',
        phone: storedUser.phone || '',
        role: storedUser.role || 'User',
        department: storedUser.department || '',
        location: storedUser.location || '',
        joinDate: storedUser.joinDate || storedUser.createdAt || new Date().toISOString().split('T')[0],
        bio: storedUser.bio || '',
      }
    : {
        name: 'Admin User',
        email: 'admin@example.com',
        phone: '+91 98765 43210',
        role: 'Administrator',
        department: 'Analytics',
        location: 'New Delhi, India',
        joinDate: '2023-01-15',
        bio: 'Dedicated to analyzing and reducing student dropout rates',
      };

  const [profile, setProfile] = useState(initialProfile);
  const [tempProfile, setTempProfile] = useState(initialProfile);

  const handleEdit = () => {
    setIsEditing(true);
    setTempProfile(profile);
  };

  const handleSave = () => {
    setProfile(tempProfile);
    // Persist updated profile to localStorage so profile shows after refresh and across the app
    try {
      const existing = localStorage.getItem('user');
      const parsed = existing ? JSON.parse(existing) : {};
      const updatedUser = { ...parsed, name: tempProfile.name, email: tempProfile.email, phone: tempProfile.phone, location: tempProfile.location, bio: tempProfile.bio };
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (e) {
      // ignore localStorage errors
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTempProfile({
      ...tempProfile,
      [name]: value,
    });
  };

  return (
    <div className={`flex-1 p-6 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="mb-6">
        <h2 className={`text-3xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>My Profile</h2>
        <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Manage your account information and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className={`rounded-lg shadow p-6 text-center ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
              <FiUser size={48} className="text-white" />
            </div>
            <h3 className={`text-xl font-bold mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>{profile.name}</h3>
            <p className={`text-sm mb-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{profile.role}</p>
            <div className={`space-y-2 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              <p><strong>Department:</strong> {profile.department}</p>
              <p><strong>Joined:</strong> {new Date(profile.joinDate).toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="lg:col-span-2">
          <div className={`rounded-lg shadow p-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex items-center justify-between mb-6">
              <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Account Information</h3>
              {!isEditing ? (
                <button
                  onClick={handleEdit}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  <FiEdit2 size={18} /> Edit Profile
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  >
                    <FiSave size={18} /> Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
                  >
                    <FiX size={18} /> Cancel
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-4">
              {/* Name */}
              <div>
                <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  <FiUser className="inline mr-2" /> Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={tempProfile.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                ) : (
                  <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>{profile.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  <FiMail className="inline mr-2" /> Email Address
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={tempProfile.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                ) : (
                  <p className={theme === 'dark' ? 'text-white' : 'text-gray-800'}>{profile.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  <FiPhone className="inline mr-2" /> Phone Number
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={tempProfile.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                ) : (
                  <p className={theme === 'dark' ? 'text-white' : 'text-gray-800'}>{profile.phone}</p>
                )}
              </div>

              {/* Location */}
              <div>
                <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  <FiMapPin className="inline mr-2" /> Location
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="location"
                    value={tempProfile.location}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                ) : (
                  <p className={theme === 'dark' ? 'text-white' : 'text-gray-800'}>{profile.location}</p>
                )}
              </div>

              {/* Bio */}
              <div>
                <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Bio</label>
                {isEditing ? (
                  <textarea
                    name="bio"
                    value={tempProfile.bio}
                    onChange={handleChange}
                    rows="3"
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                ) : (
                  <p className={theme === 'dark' ? 'text-white' : 'text-gray-800'}>{profile.bio}</p>
                )}
              </div>

              {/* Role */}
              <div>
                <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Role</label>
                <p className={`font-medium px-4 py-2 rounded-lg ${theme === 'dark' ? 'text-white bg-gray-700' : 'text-gray-800 bg-gray-100'}`}>
                  {profile.role}
                </p>
              </div>

              {/* Department */}
              <div>
                <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Department</label>
                <p className={`font-medium px-4 py-2 rounded-lg ${theme === 'dark' ? 'text-white bg-gray-700' : 'text-gray-800 bg-gray-100'}`}>
                  {profile.department}
                </p>
              </div>
            </div>
          </div>

          {/* Security Section */}
          <div className={`rounded-lg shadow p-6 mt-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Security</h3>
            <button className="w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition">
              Change Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
