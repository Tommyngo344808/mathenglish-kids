import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CURRICULUM_DATA } from '../../data/curriculum';
import { LESSON_CONTENTS } from '../../data/sampleExercises';
import { useProgressStore } from '../../stores/useProgressStore';
import LessonPlayerEngine from '../../components/LessonPlayerEngine';
import Button from '../../components/Button';
import Card from '../../components/Card';

const LessonPlayer: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { completeLesson } = useProgressStore();

  // Helper to find lesson data across all grades/modules
  const findLessonData = () => {
    for (const grade of CURRICULUM_DATA) {
      for (const module of grade.modules) {
        const lesson = module.lessons.find(l => l.id === lessonId);
        if (lesson) return { grade, module, lesson };
      }
    }
    return null;
  };

  const data = findLessonData();
  const lessonContent = lessonId ? LESSON_CONTENTS[lessonId] : null;

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Không tìm thấy bài học!</h2>
        <Button onClick={() => navigate('/student/learn')}>Quay lại</Button>
      </div>
    );
  }

  // If lesson content not available yet, show placeholder
  if (!lessonContent) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Card className="max-w-lg text-center p-8">
          <div className="text-6xl mb-4">🚧</div>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">
            Bài học đang được phát triển
          </h2>
          <p className="text-slate-600 mb-6">
            Nội dung cho bài học này sẽ sớm được cập nhật!
          </p>
          <Button onClick={() => navigate('/student/learn')}>
            Quay lại
          </Button>
        </Card>
      </div>
    );
  }

  const handleComplete = (results: any[]) => {
    if (lessonId) {
      completeLesson(lessonId, results);
    }
    navigate('/student/learn');
  };

  const handleExit = () => {
    navigate('/student/learn');
  };

  return (
    <LessonPlayerEngine
      lessonContent={lessonContent}
      onComplete={handleComplete}
      onExit={handleExit}
    />
  );
};

export default LessonPlayer;