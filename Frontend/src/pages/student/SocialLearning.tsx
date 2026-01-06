import { Users, User } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { useLanguage } from '../../context/LanguageContext';
import { mockStudyGroups } from '../../data/mockData';

export default function SocialLearning() {
  const { t } = useLanguage();

  const peers = [
    { name: 'Alice Brown', course: 'Introduction to Computer Science', progress: 65 },
    { name: 'Mike Wilson', course: 'Data Structures and Algorithms', progress: 40 },
    { name: 'Sarah Johnson', course: 'Software Engineering Principles', progress: 80 },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t.nav.socialLearning}
          </h1>
          <p className="text-gray-600">
            Connect and collaborate with fellow learners
          </p>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Study Groups</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockStudyGroups.map((group) => (
              <Card key={group.id} hover>
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {group.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {group.members} members
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  {group.description}
                </p>
                <Button variant="outline" size="sm" fullWidth>
                  Join Group
                </Button>
              </Card>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Peers in Your Courses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {peers.map((peer, index) => (
              <Card key={index}>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{peer.name}</h3>
                    <p className="text-xs text-gray-500">Student</p>
                  </div>
                </div>
                <div className="mb-2">
                  <p className="text-sm text-gray-600 mb-2">
                    Currently learning: {peer.course}
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${peer.progress}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {peer.progress}% complete
                  </p>
                </div>
                <Button variant="outline" size="sm" fullWidth>
                  Connect
                </Button>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Recent Peer Activity
          </h2>
          <Card>
            <div className="space-y-4">
              <div className="flex items-start space-x-4 pb-4 border-b border-gray-200">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-semibold">Alice Brown</span> completed a
                    quiz in Introduction to Computer Science
                  </p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 pb-4 border-b border-gray-200">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-semibold">Mike Wilson</span> joined the
                    Algorithm Masters study group
                  </p>
                  <p className="text-xs text-gray-500">5 hours ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-semibold">Sarah Johnson</span> earned the
                    "7-Day Streak" achievement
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
