import React from 'react';
import { useTeacherStore } from '../../stores/useTeacherStore';
import { FileText, Download, TrendingUp, Award } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';

const Reports: React.FC = () => {
  const { students, getStudentReport } = useTeacherStore();

  const handleExportPDF = () => {
    alert('Export PDF feature coming soon!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Reports & Analytics</h1>
          <Button onClick={handleExportPDF} className="flex items-center gap-2">
            <Download size={20} />
            Export All Reports
          </Button>
        </div>

        {/* Student Reports */}
        <div className="space-y-4">
          {students.map((student) => {
            const report = getStudentReport(student.id);
            return (
              <Card key={student.id} className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{student.name}</h3>
                    <p className="text-gray-600">Grade {student.grade}</p>
                  </div>
                  <Button variant="secondary" className="flex items-center gap-2">
                    <FileText size={18} />
                    View Full Report
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-blue-700 mb-2">
                      <Award size={20} />
                      <span className="font-medium">Total XP</span>
                    </div>
                    <p className="text-2xl font-bold text-blue-900">{report.totalXP}</p>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-green-700 mb-2">
                      <TrendingUp size={20} />
                      <span className="font-medium">Lessons Completed</span>
                    </div>
                    <p className="text-2xl font-bold text-green-900">{report.lessonsCompleted}</p>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-purple-700 mb-2">
                      <TrendingUp size={20} />
                      <span className="font-medium">Average Score</span>
                    </div>
                    <p className="text-2xl font-bold text-purple-900">{report.averageScore.toFixed(0)}%</p>
                  </div>
                </div>
              </Card>
            );
          })}

          {students.length === 0 && (
            <div className="text-center py-12">
              <FileText size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600">No student reports available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;
