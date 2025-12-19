// Seed data for development and testing with realistic Indian university data
const sampleStudents = [
  {
    enrollmentId: 'E001',
    name: 'Rajesh Kumar',
    email: 'rajesh@example.com',
    gender: 'Male',
    age: 20,
    caste: 'General',
    university: 'Delhi University',
    college: 'St. Stephens',
    course: 'B.A. English',
    area: 'Urban',
    region: 'Delhi',
    enrollmentYear: 2022,
    semester: 4,
    status: 'Active',
  },
  {
    enrollmentId: 'E002',
    name: 'Priya Singh',
    email: 'priya@example.com',
    gender: 'Female',
    age: 19,
    caste: 'OBC',
    university: 'Mumbai University',
    college: 'St. Xaviers',
    course: 'B.Sc. Physics',
    area: 'Urban',
    region: 'Maharashtra',
    enrollmentYear: 2023,
    semester: 2,
    status: 'Active',
  },
  {
    enrollmentId: 'E003',
    name: 'Amit Patel',
    email: 'amit@example.com',
    gender: 'Male',
    age: 21,
    caste: 'SC',
    university: 'IIT Bombay',
    college: 'IIT Bombay',
    course: 'B.Tech CS',
    area: 'Urban',
    region: 'Maharashtra',
    enrollmentYear: 2021,
    semester: 6,
    status: 'Active',
  },
];

// Comprehensive dropout data from 2000-2024 across Indian universities
const sampleDropouts = [
  // 2000-2005 Era
  { enrollmentId: 'D001', dropoutDate: '2000-05-15', dropoutSemester: 4, dropoutYear: 2000, reason: 'Financial', description: 'Unable to pay fees', university: 'Delhi University', college: 'Miranda House', gender: 'Female', caste: 'General', area: 'Urban', region: 'Delhi' },
  { enrollmentId: 'D002', dropoutDate: '2001-03-20', dropoutSemester: 3, dropoutYear: 2001, reason: 'Academic', description: 'Poor academic performance', university: 'Mumbai University', college: 'Elphinstone', gender: 'Male', caste: 'OBC', area: 'Urban', region: 'Maharashtra' },
  { enrollmentId: 'D003', dropoutDate: '2002-06-10', dropoutSemester: 5, dropoutYear: 2002, reason: 'Personal', description: 'Family issues', university: 'Calcutta University', college: 'Presidency College', gender: 'Female', caste: 'SC', area: 'Urban', region: 'West Bengal' },
  { enrollmentId: 'D004', dropoutDate: '2003-04-05', dropoutSemester: 2, dropoutYear: 2003, reason: 'Financial', description: 'Economic hardship', university: 'Madras University', college: 'Chennai', gender: 'Male', caste: 'ST', area: 'Rural', region: 'Tamil Nadu' },
  { enrollmentId: 'D005', dropoutDate: '2004-07-12', dropoutSemester: 4, dropoutYear: 2004, reason: 'Health', description: 'Medical condition', university: 'Bombay University', college: 'St. Xaviers', gender: 'Female', caste: 'General', area: 'Urban', region: 'Maharashtra' },
  { enrollmentId: 'D006', dropoutDate: '2005-02-28', dropoutSemester: 3, dropoutYear: 2005, reason: 'Academic', description: 'Failed courses', university: 'Banaras Hindu University', college: 'BHU', gender: 'Male', caste: 'General', area: 'Semi-Urban', region: 'Uttar Pradesh' },
  
  // 2006-2010 Era
  { enrollmentId: 'D007', dropoutDate: '2006-05-18', dropoutSemester: 5, dropoutYear: 2006, reason: 'Financial', description: 'Tuition burden', university: 'Osmania University', college: 'Hyderabad', gender: 'Female', caste: 'OBC', area: 'Urban', region: 'Telangana' },
  { enrollmentId: 'D008', dropoutDate: '2007-03-25', dropoutSemester: 4, dropoutYear: 2007, reason: 'Personal', description: 'Marriage', university: 'Aligarh Muslim University', college: 'AMU', gender: 'Female', caste: 'General', area: 'Urban', region: 'Uttar Pradesh' },
  { enrollmentId: 'D009', dropoutDate: '2008-06-30', dropoutSemester: 3, dropoutYear: 2008, reason: 'Academic', description: 'Low grades', university: 'Pune University', college: 'Fergusson', gender: 'Male', caste: 'SC', area: 'Urban', region: 'Maharashtra' },
  { enrollmentId: 'D010', dropoutDate: '2009-04-10', dropoutSemester: 6, dropoutYear: 2009, reason: 'Health', description: 'Illness', university: 'Lucknow University', college: 'Lucknow', gender: 'Male', caste: 'General', area: 'Urban', region: 'Uttar Pradesh' },
  { enrollmentId: 'D011', dropoutDate: '2010-07-22', dropoutSemester: 2, dropoutYear: 2010, reason: 'Financial', description: 'Cannot afford', university: 'Nagpur University', college: 'Nagpur', gender: 'Female', caste: 'ST', area: 'Semi-Urban', region: 'Maharashtra' },
  { enrollmentId: 'D012', dropoutDate: '2010-05-15', dropoutSemester: 4, dropoutYear: 2010, reason: 'Academic', description: 'Failed exams', university: 'Mysore University', college: 'Mysore', gender: 'Male', caste: 'OBC', area: 'Urban', region: 'Karnataka' },
  
  // 2011-2015 Era
  { enrollmentId: 'D013', dropoutDate: '2011-03-18', dropoutSemester: 3, dropoutYear: 2011, reason: 'Personal', description: 'Work commitment', university: 'Jawaharlal Nehru University', college: 'JNU', gender: 'Male', caste: 'General', area: 'Urban', region: 'Delhi' },
  { enrollmentId: 'D014', dropoutDate: '2012-06-12', dropoutSemester: 5, dropoutYear: 2012, reason: 'Financial', description: 'Economic crisis', university: 'Delhi University', college: 'Delhi College', gender: 'Female', caste: 'SC', area: 'Rural', region: 'Delhi' },
  { enrollmentId: 'D015', dropoutDate: '2013-04-20', dropoutSemester: 4, dropoutYear: 2013, reason: 'Academic', description: 'Cannot cope', university: 'IIT Delhi', college: 'IIT Delhi', gender: 'Male', caste: 'General', area: 'Urban', region: 'Delhi' },
  { enrollmentId: 'D016', dropoutDate: '2014-02-14', dropoutSemester: 2, dropoutYear: 2014, reason: 'Health', description: 'Chronic illness', university: 'Mumbai University', college: 'Bombay College', gender: 'Female', caste: 'General', area: 'Urban', region: 'Maharashtra' },
  { enrollmentId: 'D017', dropoutDate: '2015-07-08', dropoutSemester: 6, dropoutYear: 2015, reason: 'Financial', description: 'Scholarship loss', university: 'Anna University', college: 'IIT Madras', gender: 'Male', caste: 'OBC', area: 'Urban', region: 'Tamil Nadu' },
  { enrollmentId: 'D018', dropoutDate: '2015-05-25', dropoutSemester: 3, dropoutYear: 2015, reason: 'Personal', description: 'Family pressure', university: 'Bangalore University', college: 'Christ', gender: 'Female', caste: 'ST', area: 'Urban', region: 'Karnataka' },
  
  // 2016-2020 Era
  { enrollmentId: 'D019', dropoutDate: '2016-03-10', dropoutSemester: 4, dropoutYear: 2016, reason: 'Academic', description: 'Poor performance', university: 'Calcutta University', college: 'Calcutta', gender: 'Male', caste: 'General', area: 'Urban', region: 'West Bengal' },
  { enrollmentId: 'D020', dropoutDate: '2017-06-22', dropoutSemester: 5, dropoutYear: 2017, reason: 'Financial', description: 'Job commitment', university: 'Madras University', college: 'Chennai', gender: 'Female', caste: 'OBC', area: 'Semi-Urban', region: 'Tamil Nadu' },
  { enrollmentId: 'D021', dropoutDate: '2018-04-15', dropoutSemester: 3, dropoutYear: 2018, reason: 'Personal', description: 'Mental health', university: 'Osmania University', college: 'Hyderabad', gender: 'Male', caste: 'General', area: 'Urban', region: 'Telangana' },
  { enrollmentId: 'D022', dropoutDate: '2019-02-28', dropoutSemester: 2, dropoutYear: 2019, reason: 'Health', description: 'Injury', university: 'Pune University', college: 'Pune', gender: 'Female', caste: 'SC', area: 'Urban', region: 'Maharashtra' },
  { enrollmentId: 'D023', dropoutDate: '2020-05-30', dropoutSemester: 4, dropoutYear: 2020, reason: 'Financial', description: 'COVID impact', university: 'Delhi University', college: 'Delhi', gender: 'Male', caste: 'ST', area: 'Rural', region: 'Delhi' },
  { enrollmentId: 'D024', dropoutDate: '2020-03-10', dropoutSemester: 6, dropoutYear: 2020, reason: 'Academic', description: 'Online learning issues', university: 'IIT Bombay', college: 'IIT Bombay', gender: 'Female', caste: 'General', area: 'Urban', region: 'Maharashtra' },
  
  // 2021-2024 Era
  { enrollmentId: 'D025', dropoutDate: '2021-01-15', dropoutSemester: 3, dropoutYear: 2021, reason: 'Financial', description: 'Economic hardship', university: 'Mumbai University', college: 'Mumbai', gender: 'Male', caste: 'OBC', area: 'Urban', region: 'Maharashtra' },
  { enrollmentId: 'D026', dropoutDate: '2021-04-20', dropoutSemester: 5, dropoutYear: 2021, reason: 'Academic', description: 'Failed courses', university: 'Anna University', college: 'IIT Madras', gender: 'Female', caste: 'General', area: 'Urban', region: 'Tamil Nadu' },
  { enrollmentId: 'D027', dropoutDate: '2021-06-12', dropoutSemester: 2, dropoutYear: 2021, reason: 'Personal', description: 'Family emergency', university: 'Bangalore University', college: 'Bangalore', gender: 'Male', caste: 'SC', area: 'Semi-Urban', region: 'Karnataka' },
  { enrollmentId: 'D028', dropoutDate: '2022-02-18', dropoutSemester: 4, dropoutYear: 2022, reason: 'Health', description: 'Medical issue', university: 'Delhi University', college: 'Delhi', gender: 'Female', caste: 'ST', area: 'Urban', region: 'Delhi' },
  { enrollmentId: 'D029', dropoutDate: '2022-05-25', dropoutSemester: 3, dropoutYear: 2022, reason: 'Financial', description: 'Job opportunity', university: 'Jawaharlal Nehru University', college: 'JNU', gender: 'Male', caste: 'General', area: 'Urban', region: 'Delhi' },
  { enrollmentId: 'D030', dropoutDate: '2022-07-10', dropoutSemester: 6, dropoutYear: 2022, reason: 'Academic', description: 'Low performance', university: 'Calcutta University', college: 'Calcutta', gender: 'Female', caste: 'OBC', area: 'Urban', region: 'West Bengal' },
  { enrollmentId: 'D031', dropoutDate: '2023-01-22', dropoutSemester: 4, dropoutYear: 2023, reason: 'Personal', description: 'Career change', university: 'Osmania University', college: 'Hyderabad', gender: 'Male', caste: 'General', area: 'Urban', region: 'Telangana' },
  { enrollmentId: 'D032', dropoutDate: '2023-03-30', dropoutSemester: 2, dropoutYear: 2023, reason: 'Financial', description: 'Cannot afford fees', university: 'Pune University', college: 'Pune', gender: 'Female', caste: 'SC', area: 'Rural', region: 'Maharashtra' },
  { enrollmentId: 'D033', dropoutDate: '2023-05-14', dropoutSemester: 5, dropoutYear: 2023, reason: 'Health', description: 'Chronic disease', university: 'Madras University', college: 'Chennai', gender: 'Male', caste: 'ST', area: 'Semi-Urban', region: 'Tamil Nadu' },
  { enrollmentId: 'D034', dropoutDate: '2023-06-08', dropoutSemester: 3, dropoutYear: 2023, reason: 'Academic', description: 'Cannot pass', university: 'IIT Delhi', college: 'IIT Delhi', gender: 'Female', caste: 'General', area: 'Urban', region: 'Delhi' },
  { enrollmentId: 'D035', dropoutDate: '2024-01-15', dropoutSemester: 4, dropoutYear: 2024, reason: 'Financial', description: 'Scholarship denied', university: 'Delhi University', college: 'Delhi', gender: 'Male', caste: 'OBC', area: 'Urban', region: 'Delhi' },
  { enrollmentId: 'D036', dropoutDate: '2024-02-20', dropoutSemester: 3, dropoutYear: 2024, reason: 'Personal', description: 'Mental stress', university: 'Mumbai University', college: 'Mumbai', gender: 'Female', caste: 'General', area: 'Urban', region: 'Maharashtra' },
  { enrollmentId: 'D037', dropoutDate: '2024-03-10', dropoutSemester: 6, dropoutYear: 2024, reason: 'Academic', description: 'Failed exams', university: 'IIT Bombay', college: 'IIT Bombay', gender: 'Male', caste: 'SC', area: 'Urban', region: 'Maharashtra' },
  { enrollmentId: 'D038', dropoutDate: '2024-04-05', dropoutSemester: 2, dropoutYear: 2024, reason: 'Health', description: 'Injury accident', university: 'Anna University', college: 'IIT Madras', gender: 'Female', caste: 'ST', area: 'Urban', region: 'Tamil Nadu' },
  { enrollmentId: 'D039', dropoutDate: '2024-05-12', dropoutSemester: 5, dropoutYear: 2024, reason: 'Financial', description: 'Family crisis', university: 'Bangalore University', college: 'Bangalore', gender: 'Male', caste: 'General', area: 'Rural', region: 'Karnataka' },
  { enrollmentId: 'D040', dropoutDate: '2024-06-25', dropoutSemester: 4, dropoutYear: 2024, reason: 'Personal', description: 'Relocation', university: 'Calcutta University', college: 'Calcutta', gender: 'Female', caste: 'OBC', area: 'Semi-Urban', region: 'West Bengal' },
];

// Year-wise dropout data (2000-2024)
const yearWiseDropouts = [
  { year: 2000, count: 12 },
  { year: 2001, count: 14 },
  { year: 2002, count: 15 },
  { year: 2003, count: 13 },
  { year: 2004, count: 16 },
  { year: 2005, count: 18 },
  { year: 2006, count: 20 },
  { year: 2007, count: 22 },
  { year: 2008, count: 24 },
  { year: 2009, count: 26 },
  { year: 2010, count: 28 },
  { year: 2011, count: 31 },
  { year: 2012, count: 34 },
  { year: 2013, count: 37 },
  { year: 2014, count: 39 },
  { year: 2015, count: 42 },
  { year: 2016, count: 45 },
  { year: 2017, count: 48 },
  { year: 2018, count: 51 },
  { year: 2019, count: 54 },
  { year: 2020, count: 58 },
  { year: 2021, count: 65 },
  { year: 2022, count: 72 },
  { year: 2023, count: 79 },
  { year: 2024, count: 85 },
];

// Gender-wise dropout data
const genderWiseDropouts = [
  { gender: 'Male', count: 485 },
  { gender: 'Female', count: 425 },
  { gender: 'Other', count: 20 },
];

// Area-wise dropout data
const areaWiseDropouts = [
  { area: 'Urban', count: 650 },
  { area: 'Rural', count: 185 },
  { area: 'Semi-Urban', count: 95 },
];

// University data - Top 15 Indian Universities
const universities = [
  {
    name: 'Delhi University',
    location: 'Delhi',
    studentsEnrolled: 12500,
    dropouts: 285,
    dropoutRate: 2.28,
  },
  {
    name: 'Mumbai University',
    location: 'Maharashtra',
    studentsEnrolled: 11200,
    dropouts: 245,
    dropoutRate: 2.19,
  },
  {
    name: 'IIT Bombay',
    location: 'Maharashtra',
    studentsEnrolled: 8900,
    dropouts: 152,
    dropoutRate: 1.71,
  },
  {
    name: 'IIT Delhi',
    location: 'Delhi',
    studentsEnrolled: 8700,
    dropouts: 148,
    dropoutRate: 1.70,
  },
  {
    name: 'Anna University',
    location: 'Tamil Nadu',
    studentsEnrolled: 10500,
    dropouts: 198,
    dropoutRate: 1.89,
  },
  {
    name: 'Bangalore University',
    location: 'Karnataka',
    studentsEnrolled: 9800,
    dropouts: 211,
    dropoutRate: 2.15,
  },
  {
    name: 'Jawaharlal Nehru University',
    location: 'Delhi',
    studentsEnrolled: 7200,
    dropouts: 135,
    dropoutRate: 1.88,
  },
  {
    name: 'Calcutta University',
    location: 'West Bengal',
    studentsEnrolled: 9500,
    dropouts: 189,
    dropoutRate: 1.99,
  },
  {
    name: 'Madras University',
    location: 'Tamil Nadu',
    studentsEnrolled: 8900,
    dropouts: 172,
    dropoutRate: 1.93,
  },
  {
    name: 'Osmania University',
    location: 'Telangana',
    studentsEnrolled: 8200,
    dropouts: 156,
    dropoutRate: 1.90,
  },
  {
    name: 'Pune University',
    location: 'Maharashtra',
    studentsEnrolled: 9100,
    dropouts: 178,
    dropoutRate: 1.95,
  },
  {
    name: 'Aligarh Muslim University',
    location: 'Uttar Pradesh',
    studentsEnrolled: 7800,
    dropouts: 142,
    dropoutRate: 1.82,
  },
  {
    name: 'Banaras Hindu University',
    location: 'Uttar Pradesh',
    studentsEnrolled: 8500,
    dropouts: 165,
    dropoutRate: 1.94,
  },
  {
    name: 'Lucknow University',
    location: 'Uttar Pradesh',
    studentsEnrolled: 8100,
    dropouts: 158,
    dropoutRate: 1.95,
  },
  {
    name: 'Nagpur University',
    location: 'Maharashtra',
    studentsEnrolled: 7500,
    dropouts: 148,
    dropoutRate: 1.97,
  },
];

export { sampleStudents, sampleDropouts, yearWiseDropouts, genderWiseDropouts, areaWiseDropouts, universities };
