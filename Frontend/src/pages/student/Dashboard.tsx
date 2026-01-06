import { Link } from 'react-router-dom';
import { Flame } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import ProgressBar from '../../components/ProgressBar';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { mockCourses } from '../../data/mockData';

export default function StudentDashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();

  const enrolledCourses = mockCourses.filter((c) => c.isEnrolled);
  const currentStreak = 7;

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t.dashboard.welcome}, {user?.name}!
          </h1>
          <p className="text-gray-600">Continue your learning journey</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  {t.dashboard.currentStreak}
                </p>
                <p className="text-3xl font-bold text-gray-900">{currentStreak}</p>
                <p className="text-sm text-gray-600">{t.dashboard.days}</p>
              </div>
              <Flame className="w-12 h-12 text-orange-500" />
            </div>
          </Card>

          <Card>
            <div>
              <p className="text-sm text-gray-600 mb-1">
                {t.dashboard.enrolledCourses}
              </p>
              <p className="text-3xl font-bold text-gray-900">
                {enrolledCourses.length}
              </p>
              <Link
                to="/student/courses"
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                {t.dashboard.view} all
              </Link>
            </div>
          </Card>

          <Card>
            <div>
              <p className="text-sm text-gray-600 mb-1">Certificates Earned</p>
              <p className="text-3xl font-bold text-gray-900">1</p>
              <Link
                to="/student/certificates"
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                {t.dashboard.view} certificates
              </Link>
            </div>
          </Card>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Continue Learning
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.map((course) => (
              <Card key={course.id} hover>
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {course.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3">{course.instructor}</p>
                <ProgressBar progress={course.progress || 0} showLabel />
                <Link to={`/student/course/${course.id}`}>
                  <Button className="mt-4" fullWidth>
                    {t.dashboard.continue}
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {t.dashboard.recentActivity}
          </h2>
          <Card>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 pb-4 border-b border-gray-200">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    Completed "Your first program" in Introduction to Computer Science
                  </p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 pb-4 border-b border-gray-200">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    Earned achievement: 7-Day Streak
                  </p>
                  <p className="text-xs text-gray-500">1 day ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    Posted in forum: Help with setup environment
                  </p>
                  <p className="text-xs text-gray-500">2 days ago</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
