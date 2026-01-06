import { Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { mockCourses } from '../../data/mockData';

export default function InstructorMyCourses() {
  const { user } = useAuth();
  const { t } = useLanguage();

  const instructorCourses = mockCourses.filter(
    (c) => c.instructorId === user?.id || c.instructor === user?.name
  );

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {t.dashboard.createdCourses}
            </h1>
            <p className="text-gray-600">
              Manage and update your course content
            </p>
          </div>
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
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      course.status === 'published'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {course.status}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {course.title}
                </h3>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                  <span>{course.enrolledCount} students</span>
                  <span>⭐ {course.rating}</span>
                </div>
                <p className="text-sm text-gray-600">{course.category}</p>
              </div>
              <div className="flex flex-col space-y-2">
                <Link to={`/instructor/course/${course.id}`}>
                  <Button variant="outline" fullWidth>
                    {t.dashboard.edit} Content
                  </Button>
                </Link>
                <Link to={`/instructor/course/${course.id}/students`}>
                  <Button fullWidth>View Students</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
