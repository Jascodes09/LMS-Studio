import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  MessageSquare,
  Bot,
  Award,
  FileCheck,
  User,
  LogOut,
  PlusCircle,
  Users,
  ShieldCheck,
  BarChart,
  UsersRound,
  Globe,
  GraduationCap,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

interface NavItem {
  path: string;
  label: string;
  icon: JSX.Element;
}

export default function Sidebar() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  const getNavItems = (): NavItem[] => {
    if (user?.role === 'student') {
      return [
        { path: '/student/dashboard', label: t.nav.dashboard, icon: <LayoutDashboard className="w-5 h-5" /> },
        { path: '/student/courses', label: t.nav.myCourses, icon: <BookOpen className="w-5 h-5" /> },
        { path: '/student/forums', label: t.nav.forums, icon: <MessageSquare className="w-5 h-5" /> },
        { path: '/student/ai-assistant', label: t.nav.aiAssistant, icon: <Bot className="w-5 h-5" /> },
        { path: '/student/streaks', label: t.nav.streaks, icon: <Award className="w-5 h-5" /> },
        { path: '/student/certificates', label: t.nav.certificates, icon: <FileCheck className="w-5 h-5" /> },
        { path: '/student/social', label: t.nav.socialLearning, icon: <UsersRound className="w-5 h-5" /> },
        { path: '/student/profile', label: t.nav.profile, icon: <User className="w-5 h-5" /> },
      ];
    } else if (user?.role === 'instructor') {
      return [
        { path: '/instructor/dashboard', label: t.nav.dashboard, icon: <LayoutDashboard className="w-5 h-5" /> },
        { path: '/instructor/courses', label: t.nav.myCourses, icon: <BookOpen className="w-5 h-5" /> },
        { path: '/instructor/create-course', label: t.nav.createCourse, icon: <PlusCircle className="w-5 h-5" /> },
        { path: '/instructor/students', label: t.nav.studentProgress, icon: <Users className="w-5 h-5" /> },
        { path: '/instructor/forums', label: t.nav.forumsModeration, icon: <MessageSquare className="w-5 h-5" /> },
        { path: '/instructor/profile', label: t.nav.profile, icon: <User className="w-5 h-5" /> },
      ];
    } else if (user?.role === 'admin') {
      return [
        { path: '/admin/dashboard', label: t.nav.dashboard, icon: <LayoutDashboard className="w-5 h-5" /> },
        { path: '/admin/users', label: t.nav.userManagement, icon: <Users className="w-5 h-5" /> },
        { path: '/admin/courses', label: t.nav.courseApproval, icon: <ShieldCheck className="w-5 h-5" /> },
        { path: '/admin/analytics', label: t.nav.analytics, icon: <BarChart className="w-5 h-5" /> },
      ];
    }
    return [];
  };

  const navItems = getNavItems();

  return (
    <div className="w-64 bg-white h-screen fixed left-0 top-0 border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <Link to="/" className="flex items-center space-x-2">
          <GraduationCap className="w-8 h-8 text-blue-600" />
          <span className="text-xl font-bold text-gray-900">EduLMS</span>
        </Link>
      </div>

      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200 space-y-2">
        <button
          onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
          className="w-full flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <Globe className="w-5 h-5" />
          <span className="font-medium uppercase">{language}</span>
        </button>
        <button
          onClick={logout}
          className="w-full flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">{t.nav.logout}</span>
        </button>
      </div>
    </div>
  );
}
