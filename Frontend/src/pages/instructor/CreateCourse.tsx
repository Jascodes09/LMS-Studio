import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Select from '../../components/Select';
import { useLanguage } from '../../context/LanguageContext';
import { categories } from '../../data/mockData';

interface Section {
  id: string;
  title: string;
  units: Unit[];
}

interface Unit {
  id: string;
  title: string;
  type: 'video' | 'text' | 'quiz' | 'assignment';
}

export default function CreateCourse() {
  const { t } = useLanguage();
  const [sections, setSections] = useState<Section[]>([]);

  const addSection = () => {
    const newSection: Section = {
      id: Date.now().toString(),
      title: '',
      units: [],
    };
    setSections([...sections, newSection]);
  };

  const addUnit = (sectionId: string) => {
    setSections(
      sections.map((section) => {
        if (section.id === sectionId) {
          return {
            ...section,
            units: [
              ...section.units,
              {
                id: Date.now().toString(),
                title: '',
                type: 'video',
              },
            ],
          };
        }
        return section;
      })
    );
  };

  const removeSection = (sectionId: string) => {
    setSections(sections.filter((s) => s.id !== sectionId));
  };

  const removeUnit = (sectionId: string, unitId: string) => {
    setSections(
      sections.map((section) => {
        if (section.id === sectionId) {
          return {
            ...section,
            units: section.units.filter((u) => u.id !== unitId),
          };
        }
        return section;
      })
    );
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t.nav.createCourse}
          </h1>
          <p className="text-gray-600">
            Build engaging courses for your students
          </p>
        </div>

        <form className="space-y-6">
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Course Details
            </h2>
            <div className="space-y-4">
              <Input label="Course Title" placeholder="Introduction to..." required />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={4}
                  placeholder="Describe your course..."
                  required
                ></textarea>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Category"
                  options={categories
                    .filter((c) => c !== 'All')
                    .map((c) => ({ value: c, label: c }))}
                />
                <Input label="Duration" placeholder="8 weeks" required />
              </div>
              <Input
                label="Thumbnail URL"
                placeholder="https://example.com/image.jpg"
              />
            </div>
          </Card>

          <Card>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Course Content
              </h2>
              <Button type="button" onClick={addSection} size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Section
              </Button>
            </div>

            {sections.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <p className="text-gray-600 mb-4">
                  No sections yet. Add sections to build your course.
                </p>
                <Button type="button" onClick={addSection} variant="outline">
                  Add First Section
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {sections.map((section, sectionIndex) => (
                  <div key={section.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3 mb-4">
                      <Input
                        placeholder={`Section ${sectionIndex + 1} title`}
                        className="flex-1"
                      />
                      <Button
                        type="button"
                        variant="danger"
                        size="sm"
                        onClick={() => removeSection(section.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="ml-4 space-y-3">
                      {section.units.map((unit, unitIndex) => (
                        <div
                          key={unit.id}
                          className="flex items-start space-x-3 bg-gray-50 p-3 rounded-lg"
                        >
                          <Select
                            options={[
                              { value: 'video', label: 'Video' },
                              { value: 'text', label: 'Text' },
                              { value: 'quiz', label: 'Quiz' },
                              { value: 'assignment', label: 'Assignment' },
                            ]}
                            className="w-40"
                          />
                          <Input
                            placeholder={`Unit ${unitIndex + 1} title`}
                            className="flex-1"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeUnit(section.id, unit.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => addUnit(section.id)}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Unit
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <div className="flex justify-end space-x-4">
            <Button type="button" variant="outline">
              Save as Draft
            </Button>
            <Button type="submit">Publish Course</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
