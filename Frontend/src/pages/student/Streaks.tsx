import { Flame, Trophy, Calendar } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import Card from '../../components/Card';
import { useLanguage } from '../../context/LanguageContext';
import { mockAchievements } from '../../data/mockData';

export default function Streaks() {
  const { t } = useLanguage();
  const currentStreak = 7;
  const longestStreak = 14;

  const weeklyActivity = [
    { day: 'Mon', active: true },
    { day: 'Tue', active: true },
    { day: 'Wed', active: true },
    { day: 'Thu', active: true },
    { day: 'Fri', active: true },
    { day: 'Sat', active: false },
    { day: 'Sun', active: true },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t.nav.streaks}
          </h1>
          <p className="text-gray-600">
            Track your learning consistency and earn achievements
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  {t.dashboard.currentStreak}
                </p>
                <p className="text-4xl font-bold text-gray-900">
                  {currentStreak}
                </p>
                <p className="text-sm text-gray-600">{t.dashboard.days}</p>
              </div>
              <Flame className="w-16 h-16 text-orange-500" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Longest Streak</p>
                <p className="text-4xl font-bold text-gray-900">
                  {longestStreak}
                </p>
                <p className="text-sm text-gray-600">{t.dashboard.days}</p>
              </div>
              <Trophy className="w-16 h-16 text-yellow-500" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">This Week</p>
                <p className="text-4xl font-bold text-gray-900">6</p>
                <p className="text-sm text-gray-600">active days</p>
              </div>
              <Calendar className="w-16 h-16 text-blue-500" />
            </div>
          </Card>
        </div>

        <div className="mb-8">
          <Card>
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Weekly Activity
            </h2>
            <div className="flex justify-between items-end h-48">
              {weeklyActivity.map((item, index) => (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div
                    className={`w-full max-w-[60px] rounded-t-lg transition-all ${
                      item.active ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                    style={{ height: item.active ? '80%' : '20%' }}
                  ></div>
                  <p className="text-sm text-gray-600 mt-3">{item.day}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockAchievements.map((achievement) => (
              <Card
                key={achievement.id}
                className={achievement.earned ? '' : 'opacity-60'}
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">{achievement.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {achievement.description}
                  </p>
                  {achievement.earned ? (
                    <p className="text-xs text-green-600 font-medium">
                      Earned on {achievement.earnedDate}
                    </p>
                  ) : (
                    <p className="text-xs text-gray-500">Not yet earned</p>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
