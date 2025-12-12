import React from 'react';
import { useTeacherStore } from '../../stores/useTeacherStore';
import { TrendingUp, Users, Award, Clock } from 'lucide-react';
import Card from '../../components/Card';

const ProgressTracking: React.FC = () => {
  const { classrooms, getClassroomStats } = useTeacherStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Progress Tracking</h1>

        {/* Class Progress */}
        <div className="space-y-6">
          {classrooms.map((classroom) => {
            const stats = getClassroomStats(classroom.id);
            return (
              <Card key={classroom.id} className="p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">{classroom.name}</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-blue-700 mb-2">
                      <Users size={20} />
                      <span className="font-medium">Students</span>
                    </div>
                    <p className="text-3xl font-bold text-blue-900">{stats.totalStudents}</p>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-green-700 mb-2">
                      <TrendingUp size={20} />
                      <span className="font-medium">Avg Progress</span>
                    </div>
                    <p className="text-3xl font-bold text-green-900">{stats.averageProgress.toFixed(0)}%</p>
                  </div>
                  
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-purple-700 mb-2">
                      <Award size={20} />
                      <span className="font-medium">Total XP</span>
                    </div>
                    <p className="text-3xl font-bold text-purple-900">{stats.totalXP}</p>
                  </div>
                  
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-yellow-700 mb-2">
                      <Clock size={20} />
                      <span className="font-medium">Completed</span>
                    </div>
                    <p className="text-3xl font-bold text-yellow-900">{stats.completedLessons}</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Class Progress</span>
                    <span>{stats.averageProgress.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all"
                      style={{ width: `${stats.averageProgress}%` }}
                    />
                  </div>
                </div>
              </Card>
            );
          })}

          {classrooms.length === 0 && (
            <div className="text-center py-12">
              <TrendingUp size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600">No classes to track yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressTracking;
