import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Select from '../components/Select';
import { useLanguage } from '../context/LanguageContext';
import { mockCourses, categories } from '../data/mockData';

export default function CourseCatalog() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredCourses = mockCourses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t.courses.catalog}
          </h1>
          <p className="text-gray-600">
            Discover courses to expand your knowledge
          </p>
        </div>

        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder={t.courses.search}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            options={categories.map((cat) => ({ value: cat, label: cat }))}
            className="md:w-64"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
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
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {course.description}
                </p>
                <p className="text-sm text-blue-600 mb-2">{course.instructor}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{course.duration}</span>
                  <span>⭐ {course.rating}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {course.enrolledCount} {t.courses.students}
                </p>
              </div>
              {course.isEnrolled ? (
                <Link to={`/student/course/${course.id}`}>
                  <Button variant="outline" fullWidth>
                    {t.dashboard.continue}
                  </Button>
                </Link>
              ) : (
                <Link to="/login">
                  <Button fullWidth>{t.courses.enroll}</Button>
                </Link>
              )}
            </Card>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
