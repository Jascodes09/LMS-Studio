import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      const savedUser = localStorage.getItem('lms_user');
      if (savedUser) {
        const user = JSON.parse(savedUser);
        if (user.role === 'student') {
          navigate('/student/dashboard');
        } else if (user.role === 'instructor') {
          navigate('/instructor/dashboard');
        } else if (user.role === 'admin') {
          navigate('/admin/dashboard');
        }
      }
    } catch {
      setError('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-4">
            <GraduationCap className="w-10 h-10 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">EduLMS</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t.auth.login}
          </h1>
          <p className="text-gray-600">Sign in to access your account</p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              type="email"
              label={t.auth.email}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@lms.edu"
              required
            />

            <Input
              type="password"
              label={t.auth.password}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />

            {error && (
              <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                {error}
              </p>
            )}

            <div className="text-right">
              <Link
                to="/forgot-password"
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                {t.auth.forgotPassword}
              </Link>
            </div>

            <Button type="submit" fullWidth disabled={loading}>
              {loading ? 'Signing in...' : t.auth.login}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              {t.auth.noAccount}{' '}
              <Link to="/register" className="text-blue-600 hover:text-blue-700 font-medium">
                {t.auth.signUp}
              </Link>
            </p>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-xs text-gray-600 mb-2 font-semibold">Demo accounts:</p>
            <p className="text-xs text-gray-600">Student: student@lms.edu</p>
            <p className="text-xs text-gray-600">Instructor: instructor@lms.edu</p>
            <p className="text-xs text-gray-600">Admin: admin@lms.edu</p>
            <p className="text-xs text-gray-600 mt-1">Password: any</p>
          </div>
        </div>
      </div>
    </div>
  );
}
