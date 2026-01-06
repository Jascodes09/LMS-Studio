import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { CheckCircle, Circle, PlayCircle, FileText, HelpCircle, ClipboardList } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import ProgressBar from '../../components/ProgressBar';
import { mockCourses, mockCourseSections } from '../../data/mockData';

export default function CourseLearning() {
  const { courseId } = useParams();
  const course = mockCourses.find((c) => c.id === courseId);
  const sections = mockCourseSections[courseId || '1'] || mockCourseSections['1'];
  const [selectedUnit, setSelectedUnit] = useState(sections[0]?.units[0]);

  if (!course) {
    return (
      <DashboardLayout>
        <div>Course not found</div>
      </DashboardLayout>
    );
  }

  const getUnitIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <PlayCircle className="w-4 h-4" />;
      case 'text':
        return <FileText className="w-4 h-4" />;
      case 'quiz':
        return <HelpCircle className="w-4 h-4" />;
      case 'assignment':
        return <ClipboardList className="w-4 h-4" />;
      default:
        return <Circle className="w-4 h-4" />;
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{course.title}</h1>
          <p className="text-gray-600">{course.instructor}</p>
          <div className="mt-4">
            <ProgressBar progress={course.progress || 0} showLabel />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              {selectedUnit?.type === 'video' && (
                <div className="aspect-video bg-gray-900 rounded-lg mb-4 flex items-center justify-center">
                  <PlayCircle className="w-20 h-20 text-white opacity-75" />
                </div>
              )}
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {selectedUnit?.title}
              </h2>
              {selectedUnit?.type === 'text' && (
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed">
                    This is the lesson content. In a real application, this would
                    contain the actual course material including text, images,
                    code examples, and interactive elements.
                  </p>
                  <p className="text-gray-700 leading-relaxed mt-4">
                    Students would be able to read through the material at their
                    own pace and mark the unit as complete when they're ready to
                    move on.
                  </p>
                </div>
              )}
              {selectedUnit?.type === 'quiz' && (
                <div className="space-y-4">
                  <p className="text-gray-700">
                    Quiz interface would appear here with multiple choice questions,
                    true/false questions, and other assessment types.
                  </p>
                  <Button>Start Quiz</Button>
                </div>
              )}
              {selectedUnit?.type === 'assignment' && (
                <div className="space-y-4">
                  <p className="text-gray-700">
                    Assignment details and submission interface would appear here.
                    Students can upload their work and receive feedback from
                    instructors.
                  </p>
                  <Button>Submit Assignment</Button>
                </div>
              )}
              <div className="mt-6 flex justify-between items-center pt-6 border-t border-gray-200">
                <Button variant="outline">Previous</Button>
                <Button>Mark as Complete & Continue</Button>
              </div>
            </Card>
          </div>

          <div>
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Course Content
              </h3>
              <div className="space-y-4">
                {sections.map((section) => (
                  <div key={section.id}>
                    <h4 className="font-medium text-gray-900 mb-2">
                      {section.title}
                    </h4>
                    <ul className="space-y-2">
                      {section.units.map((unit) => (
                        <li key={unit.id}>
                          <button
                            onClick={() => setSelectedUnit(unit)}
                            className={`w-full flex items-center space-x-2 p-2 rounded-lg transition-colors text-left ${
                              selectedUnit?.id === unit.id
                                ? 'bg-blue-50 text-blue-600'
                                : 'hover:bg-gray-50 text-gray-700'
                            }`}
                          >
                            {unit.completed ? (
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            ) : (
                              getUnitIcon(unit.type)
                            )}
                            <span className="flex-1 text-sm">{unit.title}</span>
                            {unit.duration && (
                              <span className="text-xs text-gray-500">
                                {unit.duration}
                              </span>
                            )}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
