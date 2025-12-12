import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTeacherStore } from '../../stores/useTeacherStore';
import { ArrowLeft, Award, TrendingUp, Clock, BookOpen, AlertCircle, CheckCircle } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';

const StudentDetails: React.FC = () => {
  const { studentId } = useParams<{ studentId: string }>();
  const navigate = useNavigate();
  const { students, getStudentReport, studentProgress } = useTeacherStore();

  const student = students.find(s => s.id === studentId);
  const report = studentId ? getStudentReport(studentId) : null;
  const progress = studentId ? studentProgress.filter(p => p.studentId === studentId) : [];

  if (!student || !report) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
        <div className="max-w-7xl mx-auto text-center py-12">
          <AlertCircle size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600">Student not found</p>
          <Button onClick={() => navigate('/teacher/classes')} className="mt-4">
            Back to Classes
          </Button>
        </div>
      </div>
    );
  }

  const recentProgress = progress
    .filter(p => p.completedAt)
    .sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime())
    .slice(0, 10);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-white rounded-lg transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-4xl font-bold text-gray-800">{student.name}</h1>
            <p className="text-gray-600">Grade {student.grade} • Student ID: {student.id}</p>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Award className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total XP</p>
                <p className="text-2xl font-bold text-gray-800">{report.totalXP}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="text-green-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-gray-800">{report.lessonsCompleted}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-purple-100 p-3 rounded-lg">
                <TrendingUp className="text-purple-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Avg Score</p>
                <p className="text-2xl font-bold text-gray-800">{report.averageScore.toFixed(0)}%</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Clock className="text-yellow-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Time Spent</p>
                <p className="text-2xl font-bold text-gray-800">
                  {progress.reduce((sum, p) => sum + p.timeSpent, 0)} min
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <BookOpen size={24} />
            Recent Activity
          </h2>
          
          {recentProgress.length === 0 ? (
            <p className="text-gray-600">No activity yet</p>
          ) : (
            <div className="space-y-3">
              {recentProgress.map((p, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${
                      p.status === 'completed' ? 'bg-green-500' :
                      p.status === 'in-progress' ? 'bg-yellow-500' :
                      'bg-gray-300'
                    }`} />
                    <div>
                      <p className="font-semibold text-gray-800">{p.lessonId}</p>
                      <p className="text-sm text-gray-600">
                        {p.completedAt ? new Date(p.completedAt).toLocaleDateString() : 'In Progress'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    {p.score !== undefined && (
                      <p className="font-bold text-gray-800">{p.score}%</p>
                    )}
                    <p className="text-sm text-gray-600">{p.xpEarned} XP</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Performance Analysis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Strengths</h2>
            {report.strengths.length === 0 ? (
              <p className="text-gray-600">Not enough data yet</p>
            ) : (
              <ul className="space-y-2">
                {report.strengths.map((strength, index) => (
                  <li key={index} className="flex items-center gap-2 text-green-700">
                    <CheckCircle size={16} />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Areas for Improvement</h2>
            {report.weaknesses.length === 0 ? (
              <p className="text-gray-600">Doing great in all areas!</p>
            ) : (
              <ul className="space-y-2">
                {report.weaknesses.map((weakness, index) => (
                  <li key={index} className="flex items-center gap-2 text-yellow-700">
                    <AlertCircle size={16} />
                    <span>{weakness}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;
