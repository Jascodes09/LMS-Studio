import { useState } from 'react';
import { MessageSquare, User } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { useLanguage } from '../../context/LanguageContext';
import { mockForums } from '../../data/mockData';

export default function Forums() {
  const { t } = useLanguage();
  const [selectedThread, setSelectedThread] = useState(mockForums[0]);

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {t.nav.forums}
            </h1>
            <p className="text-gray-600">
              Connect with peers and instructors
            </p>
          </div>
          <Button>New Thread</Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Recent Discussions
              </h3>
              <div className="space-y-3">
                {mockForums.map((thread) => (
                  <button
                    key={thread.id}
                    onClick={() => setSelectedThread(thread)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      selectedThread?.id === thread.id
                        ? 'bg-blue-50 border-2 border-blue-200'
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-start space-x-2 mb-2">
                      <MessageSquare className="w-4 h-4 text-gray-600 mt-1" />
                      <h4 className="font-medium text-gray-900 text-sm">
                        {thread.title}
                      </h4>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{thread.author}</span>
                      <span>{thread.replies.length} replies</span>
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          </div>

          <div className="lg:col-span-2">
            {selectedThread && (
              <Card>
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {selectedThread.title}
                  </h2>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {selectedThread.author}
                        {selectedThread.authorRole === 'instructor' && (
                          <span className="ml-2 text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                            Instructor
                          </span>
                        )}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(selectedThread.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-700">{selectedThread.content}</p>
                </div>

                <div className="space-y-4 mb-6">
                  <h3 className="font-semibold text-gray-900">
                    Replies ({selectedThread.replies.length})
                  </h3>
                  {selectedThread.replies.map((reply) => (
                    <div
                      key={reply.id}
                      className="bg-gray-50 p-4 rounded-lg"
                    >
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">
                            {reply.author}
                            {reply.authorRole === 'instructor' && (
                              <span className="ml-2 text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                                Instructor
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(reply.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <p className="text-gray-700 text-sm">{reply.content}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <textarea
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={4}
                    placeholder="Write your reply..."
                  ></textarea>
                  <div className="mt-3 flex justify-end">
                    <Button>Post Reply</Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
