import React from 'react';
import { useTeacherStore } from '../../stores/useTeacherStore';
import { Users, BookOpen, ClipboardList, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import Card from '../../components/Card';

const TeacherDashboard: React.FC = () => {
  const { getDashboardStats, classrooms, students, assignments } = useTeacherStore();
  const stats = getDashboardStats();

  const statCards = [
    { icon: Users, label: 'Total Classes', value: stats.totalClasses, color: 'bg-blue-500' },
    { icon: Users, label: 'Total Students', value: stats.totalStudents, color: 'bg-green-500' },
    { icon: ClipboardList, label: 'Active Assignments', value: stats.pendingAssignments, color: 'bg-yellow-500' },
    { icon: TrendingUp, label: 'Avg Progress', value: `${stats.averageClassProgress.toFixed(0)}%`, color: 'bg-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Teacher Dashboard</h1>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="text-white" size={24} />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <BookOpen size={24} />
              Recent Classes
            </h2>
            {classrooms.length === 0 ? (
              <p className="text-gray-600">No classes yet. Create your first class!</p>
            ) : (
              <div className="space-y-3">
                {classrooms.slice(0, 5).map((classroom) => (
                  <div key={classroom.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-800">{classroom.name}</p>
                      <p className="text-sm text-gray-600">Grade {classroom.grade} • {classroom.studentIds.length} students</p>
                    </div>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      View →
                    </button>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <ClipboardList size={24} />
              Recent Assignments
            </h2>
            {assignments.length === 0 ? (
              <p className="text-gray-600">No assignments yet. Create your first assignment!</p>
            ) : (
              <div className="space-y-3">
                {assignments.slice(0, 5).map((assignment) => (
                  <div key={assignment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-800">{assignment.title}</p>
                      <p className="text-sm text-gray-600">
                        {assignment.status === 'active' ? '🟢 Active' : assignment.status === 'completed' ? '✅ Completed' : '🔴 Overdue'}
                      </p>
                    </div>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      View →
                    </button>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Alerts */}
        {stats.alerts.length > 0 && (
          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <AlertCircle size={24} />
              Alerts & Notifications
            </h2>
            <div className="space-y-3">
              {stats.alerts.map((alert, index) => (
                <div key={index} className={`p-4 rounded-lg ${
                  alert.type === 'warning' ? 'bg-yellow-50 border border-yellow-200' :
                  alert.type === 'success' ? 'bg-green-50 border border-green-200' :
                  'bg-blue-50 border border-blue-200'
                }`}>
                  <p className="text-gray-800">{alert.message}</p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default TeacherDashboard;
