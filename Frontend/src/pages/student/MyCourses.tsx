import { Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import ProgressBar from '../../components/ProgressBar';
import { useLanguage } from '../../context/LanguageContext';
import { mockCourses } from '../../data/mockData';

export default function MyCourses() {
  const { t } = useLanguage();
  const enrolledCourses = mockCourses.filter((c) => c.isEnrolled);

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t.dashboard.enrolledCourses}
          </h1>
          <p className="text-gray-600">
            Manage your learning progress across all courses
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrolledCourses.map((course) => (
            <Card key={course.id} hover>
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {course.title}
                </h3>
                <p className="text-sm text-gray-600 mb-2">{course.instructor}</p>
                <div className="flex items-center text-sm text-gray-500 space-x-4">
                  <span>{course.duration}</span>
                  <span>⭐ {course.rating}</span>
                </div>
              </div>
              <ProgressBar progress={course.progress || 0} showLabel />
              <div className="mt-4 flex space-x-2">
                <Link to={`/student/course/${course.id}`} className="flex-1">
                  <Button fullWidth>{t.dashboard.continue}</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
