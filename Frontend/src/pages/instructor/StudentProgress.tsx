import { useState } from 'react';
import { User, TrendingUp, TrendingDown } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import Card from '../../components/Card';
import Select from '../../components/Select';
import ProgressBar from '../../components/ProgressBar';
import { useLanguage } from '../../context/LanguageContext';
import { mockCourses } from '../../data/mockData';

export default function StudentProgress() {
  const { t } = useLanguage();
  const [selectedCourse, setSelectedCourse] = useState('all');

  const students = [
    {
      id: '1',
      name: 'John Student',
      email: 'john@example.com',
      course: 'Introduction to Computer Science',
      progress: 45,
      lastActive: '2 hours ago',
      quizScore: 85,
      trend: 'up',
    },
    {
      id: '2',
      name: 'Alice Brown',
      email: 'alice@example.com',
      course: 'Introduction to Computer Science',
      progress: 65,
      lastActive: '1 day ago',
      quizScore: 92,
      trend: 'up',
    },
    {
      id: '3',
      name: 'Mike Wilson',
      email: 'mike@example.com',
      course: 'Data Structures and Algorithms',
      progress: 20,
      lastActive: '3 days ago',
      quizScore: 78,
      trend: 'down',
    },
    {
      id: '4',
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      course: 'Introduction to Computer Science',
      progress: 80,
      lastActive: '5 hours ago',
      quizScore: 88,
      trend: 'up',
    },
  ];

  const courseOptions = [
    { value: 'all', label: 'All Courses' },
    ...mockCourses.map((c) => ({ value: c.id, label: c.title })),
  ];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t.nav.studentProgress}
          </h1>
          <p className="text-gray-600">
            Monitor student performance and engagement
          </p>
        </div>

        <div className="mb-6">
          <Select
            label="Filter by Course"
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            options={courseOptions}
            className="max-w-md"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <p className="text-sm text-gray-600 mb-1">Total Students</p>
            <p className="text-3xl font-bold text-gray-900">632</p>
          </Card>
          <Card>
            <p className="text-sm text-gray-600 mb-1">Average Progress</p>
            <p className="text-3xl font-bold text-gray-900">58%</p>
          </Card>
          <Card>
            <p className="text-sm text-gray-600 mb-1">Completion Rate</p>
            <p className="text-3xl font-bold text-gray-900">34%</p>
          </Card>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Student
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Course
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Progress
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Quiz Score
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Last Active
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Trend
                  </th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr
                    key={student.id}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {student.name}
                          </p>
                          <p className="text-sm text-gray-500">
                            {student.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">
                      {student.course}
                    </td>
                    <td className="py-4 px-4">
                      <div className="w-32">
                        <ProgressBar progress={student.progress} />
                        <p className="text-xs text-gray-600 mt-1">
                          {student.progress}%
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          student.quizScore >= 85
                            ? 'bg-green-100 text-green-700'
                            : student.quizScore >= 70
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {student.quizScore}%
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">
                      {student.lastActive}
                    </td>
                    <td className="py-4 px-4">
                      {student.trend === 'up' ? (
                        <TrendingUp className="w-5 h-5 text-green-600" />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-red-600" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
