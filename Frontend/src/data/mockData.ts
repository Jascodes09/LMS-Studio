import { Course, CourseSection, ForumThread, Achievement, Certificate, StudyGroup, Analytics } from '../types';

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Introduction to Computer Science',
    description: 'Learn the fundamentals of computer science and programming',
    instructor: 'Dr. Sarah Instructor',
    instructorId: '2',
    thumbnail: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Computer Science',
    duration: '12 weeks',
    enrolledCount: 245,
    rating: 4.8,
    progress: 45,
    isEnrolled: true,
    status: 'published',
  },
  {
    id: '2',
    title: 'Data Structures and Algorithms',
    description: 'Master essential data structures and algorithmic thinking',
    instructor: 'Dr. Sarah Instructor',
    instructorId: '2',
    thumbnail: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Computer Science',
    duration: '10 weeks',
    enrolledCount: 189,
    rating: 4.9,
    progress: 20,
    isEnrolled: true,
    status: 'published',
  },
  {
    id: '3',
    title: 'Web Development Fundamentals',
    description: 'Build modern web applications with HTML, CSS, and JavaScript',
    instructor: 'Prof. Michael Chen',
    instructorId: '4',
    thumbnail: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Web Development',
    duration: '8 weeks',
    enrolledCount: 312,
    rating: 4.7,
    isEnrolled: false,
    status: 'published',
  },
  {
    id: '4',
    title: 'Machine Learning Basics',
    description: 'Introduction to machine learning concepts and applications',
    instructor: 'Dr. Emily Watson',
    instructorId: '5',
    thumbnail: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Artificial Intelligence',
    duration: '14 weeks',
    enrolledCount: 156,
    rating: 4.6,
    isEnrolled: false,
    status: 'published',
  },
  {
    id: '5',
    title: 'Database Management Systems',
    description: 'Learn to design and manage relational databases',
    instructor: 'Dr. Sarah Instructor',
    instructorId: '2',
    thumbnail: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Database',
    duration: '10 weeks',
    enrolledCount: 198,
    rating: 4.5,
    isEnrolled: false,
    status: 'published',
  },
  {
    id: '6',
    title: 'Software Engineering Principles',
    description: 'Best practices in software development and project management',
    instructor: 'Prof. Robert Johnson',
    instructorId: '6',
    thumbnail: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Software Engineering',
    duration: '12 weeks',
    enrolledCount: 223,
    rating: 4.8,
    progress: 75,
    isEnrolled: true,
    status: 'published',
  },
];

export const mockCourseSections: { [courseId: string]: CourseSection[] } = {
  '1': [
    {
      id: 's1',
      title: 'Introduction to Programming',
      units: [
        { id: 'u1', title: 'What is Programming?', type: 'video', duration: '15 min', completed: true },
        { id: 'u2', title: 'Setting up your environment', type: 'text', duration: '10 min', completed: true },
        { id: 'u3', title: 'Your first program', type: 'video', duration: '20 min', completed: false },
        { id: 'u4', title: 'Quiz: Programming Basics', type: 'quiz', completed: false },
      ],
    },
    {
      id: 's2',
      title: 'Variables and Data Types',
      units: [
        { id: 'u5', title: 'Understanding Variables', type: 'video', duration: '18 min', completed: false },
        { id: 'u6', title: 'Common Data Types', type: 'text', duration: '12 min', completed: false },
        { id: 'u7', title: 'Assignment: Variable Practice', type: 'assignment', completed: false },
      ],
    },
    {
      id: 's3',
      title: 'Control Structures',
      units: [
        { id: 'u8', title: 'Conditional Statements', type: 'video', duration: '22 min', completed: false },
        { id: 'u9', title: 'Loops and Iteration', type: 'video', duration: '25 min', completed: false },
      ],
    },
  ],
};

export const mockForums: ForumThread[] = [
  {
    id: 'f1',
    courseId: '1',
    title: 'Help with setup environment on Mac',
    author: 'John Student',
    authorRole: 'student',
    content: 'I am having trouble setting up the development environment on macOS. Any suggestions?',
    createdAt: '2024-01-15T10:30:00Z',
    replies: [
      {
        id: 'r1',
        author: 'Dr. Sarah Instructor',
        authorRole: 'instructor',
        content: 'Make sure you have the latest version of Xcode command line tools installed. You can install them using: xcode-select --install',
        createdAt: '2024-01-15T11:00:00Z',
      },
      {
        id: 'r2',
        author: 'Alice Brown',
        authorRole: 'student',
        content: 'I had the same issue. Installing Homebrew first helped me manage dependencies better.',
        createdAt: '2024-01-15T14:20:00Z',
      },
    ],
  },
  {
    id: 'f2',
    courseId: '1',
    title: 'Best practices for variable naming?',
    author: 'Mike Wilson',
    authorRole: 'student',
    content: 'What are the recommended conventions for naming variables in this course?',
    createdAt: '2024-01-16T09:15:00Z',
    replies: [
      {
        id: 'r3',
        author: 'Dr. Sarah Instructor',
        authorRole: 'instructor',
        content: 'Use camelCase for variables and functions, PascalCase for classes. Keep names descriptive but concise.',
        createdAt: '2024-01-16T10:00:00Z',
      },
    ],
  },
];

export const mockAchievements: Achievement[] = [
  {
    id: 'a1',
    title: 'First Course Completed',
    description: 'Complete your first course',
    icon: '🎓',
    earned: true,
    earnedDate: '2024-01-10',
  },
  {
    id: 'a2',
    title: '7-Day Streak',
    description: 'Learn for 7 consecutive days',
    icon: '🔥',
    earned: true,
    earnedDate: '2024-01-12',
  },
  {
    id: 'a3',
    title: 'Forum Contributor',
    description: 'Help 10 peers in forums',
    icon: '💬',
    earned: false,
  },
  {
    id: 'a4',
    title: '30-Day Streak',
    description: 'Learn for 30 consecutive days',
    icon: '⭐',
    earned: false,
  },
  {
    id: 'a5',
    title: 'Quiz Master',
    description: 'Score 100% on 5 quizzes',
    icon: '🏆',
    earned: false,
  },
];

export const mockCertificates: Certificate[] = [
  {
    id: 'c1',
    courseId: '1',
    courseName: 'Introduction to Computer Science',
    studentName: 'John Student',
    completionDate: '2024-01-10',
    certificateNumber: 'LMS-2024-001234',
  },
];

export const mockStudyGroups: StudyGroup[] = [
  {
    id: 'sg1',
    courseId: '1',
    name: 'CS101 Study Group',
    members: 8,
    description: 'Weekly study sessions for CS fundamentals',
  },
  {
    id: 'sg2',
    courseId: '2',
    name: 'Algorithm Masters',
    members: 12,
    description: 'Practice coding problems together',
  },
  {
    id: 'sg3',
    courseId: '6',
    name: 'SE Project Team',
    members: 5,
    description: 'Collaborative project work',
  },
];

export const mockAnalytics: Analytics = {
  totalUsers: 1248,
  totalCourses: 48,
  totalEnrollments: 3567,
  activeUsers: 892,
};

export const categories = [
  'All',
  'Computer Science',
  'Web Development',
  'Artificial Intelligence',
  'Database',
  'Software Engineering',
  'Mobile Development',
  'Cybersecurity',
];
