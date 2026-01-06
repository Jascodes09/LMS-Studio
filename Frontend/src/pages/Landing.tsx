import { Link } from 'react-router-dom';
import { BookOpen, Award, MessageSquare, Bot, Trophy } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import Button from '../components/Button';
import Card from '../components/Card';
import { useLanguage } from '../context/LanguageContext';

export default function Landing() {
  const { t } = useLanguage();

  const features = [
    {
      icon: <BookOpen className="w-12 h-12 text-blue-600" />,
      title: t.landing.features.courseCreation,
      description: t.landing.features.courseCreationDesc,
    },
    {
      icon: <Award className="w-12 h-12 text-blue-600" />,
      title: t.landing.features.assessments,
      description: t.landing.features.assessmentsDesc,
    },
    {
      icon: <MessageSquare className="w-12 h-12 text-blue-600" />,
      title: t.landing.features.forums,
      description: t.landing.features.forumsDesc,
    },
    {
      icon: <Bot className="w-12 h-12 text-blue-600" />,
      title: t.landing.features.aiSupport,
      description: t.landing.features.aiSupportDesc,
    },
    {
      icon: <Trophy className="w-12 h-12 text-blue-600" />,
      title: t.landing.features.gamification,
      description: t.landing.features.gamificationDesc,
    },
  ];

  return (
    <PublicLayout>
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              {t.landing.title}
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              {t.landing.subtitle}
            </p>
            <div className="flex justify-center gap-4">
              <Link to="/register">
                <Button size="lg">{t.landing.cta.getStarted}</Button>
              </Link>
              <Link to="/courses">
                <Button variant="outline" size="lg">
                  {t.landing.cta.learnMore}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            {t.landing.features.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} hover>
                <div className="text-center">
                  <div className="flex justify-center mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to start learning?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of students and instructors on our platform
          </p>
          <Link to="/register">
            <Button variant="secondary" size="lg">
              {t.landing.cta.getStarted}
            </Button>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
