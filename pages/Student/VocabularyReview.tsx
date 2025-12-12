import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUIStore } from '../../stores/useUIStore';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { ArrowLeft, Volume2, BookOpen, Star, Check } from 'lucide-react';

interface VocabWord {
  id: string;
  word: string;
  translation: string;
  pronunciation: string;
  example: { en: string; vi: string };
  category: string;
  image: string;
}

const VocabularyReview: React.FC = () => {
  const navigate = useNavigate();
  const language = useUIStore((state) => state.language);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());

  // Mock vocabulary data
  const vocabulary: VocabWord[] = [
    {
      id: '1',
      word: 'ONE',
      translation: 'Một',
      pronunciation: '/wʌn/',
      example: { en: 'I have ONE apple', vi: 'Tôi có MỘT quả táo' },
      category: 'Numbers',
      image: '1️⃣'
    },
    {
      id: '2',
      word: 'TWO',
      translation: 'Hai',
      pronunciation: '/tuː/',
      example: { en: 'I see TWO dogs', vi: 'Tôi thấy HAI con chó' },
      category: 'Numbers',
      image: '2️⃣'
    },
  ];

  const categories = ['ALL', 'Numbers', 'Shapes', 'Operations'];

  const filteredVocab = selectedCategory === 'ALL'
    ? vocabulary
    : vocabulary.filter(v => v.category === selectedCategory);

  const toggleFlip = (id: string) => {
    const newFlipped = new Set(flippedCards);
    if (newFlipped.has(id)) {
      newFlipped.delete(id);
    } else {
      newFlipped.add(id);
    }
    setFlippedCards(newFlipped);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate('/student')}
            icon={<ArrowLeft size={20} />}
          >
            {language === 'en' ? 'Back' : 'Quay lại'}
          </Button>
          <h1 className="text-3xl font-bold text-slate-800">
            {language === 'en' ? 'Vocabulary' : 'Từ vựng'}
          </h1>
          <div className="w-20"></div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Vocabulary Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {filteredVocab.map((vocab) => {
            const isFlipped = flippedCards.has(vocab.id);
            
            return (
              <div
                key={vocab.id}
                className="perspective-1000 cursor-pointer"
                onClick={() => toggleFlip(vocab.id)}
              >
                <div className={`relative preserve-3d transition-transform duration-500 ${isFlipped ? 'rotate-y-180' : ''}`}>
                  {/* Front */}
                  <Card className={`p-6 text-center ${isFlipped ? 'hidden' : 'block'}`}>
                    <div className="text-6xl mb-4">{vocab.image}</div>
                    <h3 className="text-2xl font-bold text-primary mb-2">{vocab.word}</h3>
                    <p className="text-slate-600 mb-4">{vocab.pronunciation}</p>
                    <Button variant="secondary" size="sm" icon={<Volume2 size={16} />}>
                      {language === 'en' ? 'Listen' : 'Nghe'}
                    </Button>
                  </Card>

                  {/* Back */}
                  <Card className={`p-6 bg-gradient-to-br from-blue-50 to-purple-50 ${isFlipped ? 'block' : 'hidden'}`}>
                    <div className="text-center mb-4">
                      <h3 className="text-2xl font-bold text-slate-800 mb-2">{vocab.translation}</h3>
                      <p className="text-sm text-slate-600 italic mb-4">"{vocab.example[language]}"</p>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-green-600">
                      <Check size={16} />
                      <span className="text-sm font-bold">{language === 'en' ? 'Learned' : 'Đã học'}</span>
                    </div>
                  </Card>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default VocabularyReview;
