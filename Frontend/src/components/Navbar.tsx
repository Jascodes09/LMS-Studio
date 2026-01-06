import { Link } from 'react-router-dom';
import { Globe, GraduationCap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Button from './Button';

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <GraduationCap className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">EduLMS</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              {t.nav.home}
            </Link>
            <Link
              to="/courses"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              {t.nav.courses}
            </Link>
            <Link to="/login">
              <Button variant="outline" size="sm">
                {t.nav.login}
              </Button>
            </Link>
            <Link to="/register">
              <Button size="sm">{t.nav.register}</Button>
            </Link>
            <button
              onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
              className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium uppercase">{language}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
