import { Award, Download } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { mockCertificates } from '../../data/mockData';

export default function Certificates() {
  const { user } = useAuth();
  const { t } = useLanguage();

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t.nav.certificates}
          </h1>
          <p className="text-gray-600">Your earned certificates and credentials</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {mockCertificates.map((cert) => (
            <Card key={cert.id}>
              <div className="border-4 border-blue-600 rounded-lg p-8 mb-4 bg-gradient-to-br from-blue-50 to-white">
                <div className="text-center">
                  <div className="flex justify-center mb-4">
                    <Award className="w-16 h-16 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Certificate of Completion
                  </h3>
                  <p className="text-lg text-gray-700 mb-2">
                    This certifies that
                  </p>
                  <p className="text-2xl font-bold text-blue-600 mb-4">
                    {user?.name}
                  </p>
                  <p className="text-gray-700 mb-2">has successfully completed</p>
                  <p className="text-xl font-semibold text-gray-900 mb-4">
                    {cert.courseName}
                  </p>
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                      Completion Date:{' '}
                      {new Date(cert.completionDate).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Certificate Number: {cert.certificateNumber}
                    </p>
                  </div>
                </div>
              </div>
              <Button fullWidth>
                <Download className="w-4 h-4 mr-2" />
                Download Certificate
              </Button>
            </Card>
          ))}
        </div>

        {mockCertificates.length === 0 && (
          <Card className="text-center py-12">
            <Award className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Certificates Yet
            </h3>
            <p className="text-gray-600">
              Complete courses to earn certificates
            </p>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
