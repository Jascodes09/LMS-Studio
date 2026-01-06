import { Link } from 'react-router-dom';
import { BookOpen, Users, MessageSquare, TrendingUp } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { mockCourses } from '../../data/mockData';

export default function InstructorDashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();

  const instructorCourses = mockCourses.filter(
    (c) => c.instructorId === user?.id || c.instructor === user?.name
  );

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t.dashboard.welcome}, {user?.name}!
          </h1>
          <p className="text-gray-600">Manage your courses and students</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Courses</p>
                <p className="text-3xl font-bold text-gray-900">
                  {instructorCourses.length}
                </p>
              </div>
              <BookOpen className="w-10 h-10 text-blue-600" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Students</p>
                <p className="text-3xl font-bold text-gray-900">632</p>
              </div>
              <Users className="w-10 h-10 text-green-600" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Forum Posts</p>
                <p className="text-3xl font-bold text-gray-900">24</p>
              </div>
              <MessageSquare className="w-10 h-10 text-purple-600" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Avg. Rating</p>
                <p className="text-3xl font-bold text-gray-900">4.7</p>
              </div>
              <TrendingUp className="w-10 h-10 text-yellow-600" />
            </div>
          </Card>
        </div>

        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Your Courses</h2>
            <Link to="/instructor/create-course">
              <Button>{t.nav.createCourse}</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {instructorCourses.map((course) => (
              <Card key={course.id} hover>
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {course.title}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>{course.enrolledCount} students</span>
                    <span>⭐ {course.rating}</span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Link to={`/instructor/course/${course.id}`} className="flex-1">
                    <Button variant="outline" size="sm" fullWidth>
                      {t.dashboard.edit}
                    </Button>
                  </Link>
                  <Link to={`/instructor/course/${course.id}/students`} className="flex-1">
                    <Button size="sm" fullWidth>
                      {t.dashboard.manage}
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Recent Activity
          </h2>
          <Card>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 pb-4 border-b border-gray-200">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    15 new students enrolled in Introduction to Computer Science
                  </p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 pb-4 border-b border-gray-200">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    New forum post requires moderation
                  </p>
                  <p className="text-xs text-gray-500">5 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    Course rating updated: 4.7 stars
                  </p>
                  <p className="text-xs text-gray-500">1 day ago</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
