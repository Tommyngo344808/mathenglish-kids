import React, { useState } from 'react';
import { useTeacherStore } from '../../stores/useTeacherStore';
import { Plus, Users, Edit, Trash2, UserPlus } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';

const ClassManagement: React.FC = () => {
  const { classrooms, students, createClassroom, deleteClassroom, addStudentToClassroom, getStudentsByClassroom } = useTeacherStore();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newClassName, setNewClassName] = useState('');
  const [newClassGrade, setNewClassGrade] = useState(1);

  const handleCreateClass = () => {
    if (!newClassName.trim()) return;
    createClassroom({
      name: newClassName,
      grade: newClassGrade,
      teacherId: 'teacher-1',
      studentIds: [],
    });
    setNewClassName('');
    setNewClassGrade(1);
    setShowCreateModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Class Management</h1>
          <Button onClick={() => setShowCreateModal(true)} className="flex items-center gap-2">
            <Plus size={20} />
            Create New Class
          </Button>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classrooms.map((classroom) => {
            const classStudents = getStudentsByClassroom(classroom.id);
            return (
              <Card key={classroom.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{classroom.name}</h3>
                    <p className="text-gray-600">Grade {classroom.grade}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="text-blue-600 hover:text-blue-700">
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => deleteClassroom(classroom.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Users size={18} />
                    <span>{classStudents.length} Students</span>
                  </div>

                  <div className="pt-3 border-t">
                    <Button 
                      variant="secondary" 
                      className="w-full flex items-center justify-center gap-2"
                    >
                      <UserPlus size={18} />
                      Add Students
                    </Button>
                  </div>

                  <Button className="w-full">
                    View Details →
                  </Button>
                </div>
              </Card>
            );
          })}

          {classrooms.length === 0 && (
            <div className="col-span-full text-center py-12">
              <Users size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 mb-4">No classes yet</p>
              <Button onClick={() => setShowCreateModal(true)}>
                Create Your First Class
              </Button>
            </div>
          )}
        </div>

        {/* Create Class Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="p-6 max-w-md w-full mx-4">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Create New Class</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Class Name</label>
                  <input
                    type="text"
                    value={newClassName}
                    onChange={(e) => setNewClassName(e.target.value)}
                    placeholder="e.g., Class 1A"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Grade</label>
                  <select
                    value={newClassGrade}
                    onChange={(e) => setNewClassGrade(Number(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {[1, 2, 3, 4, 5].map((grade) => (
                      <option key={grade} value={grade}>Grade {grade}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button onClick={handleCreateClass} className="flex-1">
                    Create Class
                  </Button>
                  <Button 
                    variant="secondary" 
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClassManagement;
