import React, { useState } from 'react';
import { useTeacherStore } from '../../stores/useTeacherStore';
import { Plus, ClipboardList, Calendar, Users } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';

const Assignments: React.FC = () => {
  const { assignments, classrooms, createAssignment } = useTeacherStore();
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Assignments</h1>
          <Button onClick={() => setShowCreateModal(true)} className="flex items-center gap-2">
            <Plus size={20} />
            Create Assignment
          </Button>
        </div>

        {/* Assignments List */}
        <div className="space-y-4">
          {assignments.map((assignment) => {
            const classroom = classrooms.find(c => c.id === assignment.classroomId);
            return (
              <Card key={assignment.id} className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{assignment.title}</h3>
                    {assignment.description && (
                      <p className="text-gray-600 mb-3">{assignment.description}</p>
                    )}
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Users size={16} />
                        <span>{classroom?.name || 'Unknown Class'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ClipboardList size={16} />
                        <span>{assignment.lessonIds.length} Lessons</span>
                      </div>
                      {assignment.dueDate && (
                        <div className="flex items-center gap-2">
                          <Calendar size={16} />
                          <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                        </div>
                      )}
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        assignment.status === 'active' ? 'bg-green-100 text-green-700' :
                        assignment.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {assignment.status.toUpperCase()}
                      </div>
                    </div>
                  </div>
                  
                  <Button variant="secondary">View Progress</Button>
                </div>
              </Card>
            );
          })}

          {assignments.length === 0 && (
            <div className="text-center py-12">
              <ClipboardList size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 mb-4">No assignments yet</p>
              <Button onClick={() => setShowCreateModal(true)}>
                Create Your First Assignment
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Assignments;
