import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Rocket, Brain, Globe, Trophy } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="pt-12 pb-32 overflow-visible">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 space-y-8">
              <h1 className="font-comic font-bold text-5xl lg:text-7xl text-slate-900 leading-tight">
                Learn Math & <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">
                  English
                </span> Together!
              </h1>
              
              <p className="text-xl text-slate-600 max-w-lg">
                The most fun way for Vietnamese children to master Mathematics while building English vocabulary naturally.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Button 
                  variant="fun" 
                  size="xl" 
                  onClick={() => navigate('/role-select')}
                  icon={<Rocket className="mr-2" />}
                >
                  Start Learning
                </Button>
                <Button 
                  variant="secondary" 
                  size="xl"
                  onClick={() => {}}
                >
                  View Demo
                </Button>
              </div>
            </div>

            <div className="lg:w-1/2 relative z-0">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-200 to-purple-200 rounded-full blur-3xl opacity-30 transform translate-x-10 translate-y-10 -z-10"></div>
              <img 
                src="https://picsum.photos/800/600" 
                alt="Happy kids learning" 
                className="relative rounded-3xl shadow-2xl border-8 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500"
              />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce z-10">
                <div className="bg-yellow-100 p-3 rounded-full text-yellow-600">
                  <Trophy size={24} fill="currentColor" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase">Daily Streak</p>
                  <p className="font-bold text-slate-800">5 Days!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-comic font-bold text-4xl text-slate-900 mb-4">Why Parents Love Us</h2>
            <p className="text-lg text-slate-600">Designed by educators to ensure your child gains confidence in both numbers and language.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Brain className="text-purple-600" size={32} />}
              title="Dual Learning"
              description="Master mathematical concepts while simultaneously acquiring essential English terminology."
              color="bg-purple-50"
            />
            <FeatureCard 
              icon={<Globe className="text-blue-600" size={32} />}
              title="Bilingual Support"
              description="Full Vietnamese support helps children understand concepts before practicing in English."
              color="bg-blue-50"
            />
            <FeatureCard 
              icon={<Trophy className="text-yellow-600" size={32} />}
              title="Gamified Progress"
              description="Earn XP, badges, and rewards to keep motivation high every single day."
              color="bg-yellow-50"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string; color: string }> = ({ 
  icon, title, description, color 
}) => (
  <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow">
    <div className={`w-16 h-16 ${color} rounded-2xl flex items-center justify-center mb-6`}>
      {icon}
    </div>
    <h3 className="font-bold text-xl text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </Card>
);

export default Landing;