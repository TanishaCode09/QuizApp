import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, BookOpen, Trophy, Users } from 'lucide-react';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('mixed');

  const handleStartQuiz = () => {
    navigate('/quiz');
  };

  const features = [
    {
      icon: BookOpen,
      title: 'Diverse Topics',
      description: 'Questions spanning multiple categories including science, history, arts, and more',
    },
    {
      icon: Trophy,
      title: 'Instant Results',
      description: 'Get detailed feedback and see your performance immediately after completion',
    },
    {
      icon: Users,
      title: 'Challenge Yourself',
      description: 'Test your knowledge against a variety of difficulty levels',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Quiz Challenge
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Test your knowledge with our interactive quiz featuring questions from various topics. 
            Challenge yourself and see how much you really know!
          </p>
          
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Ready to Start?</h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Choose Difficulty Level
              </label>
              <div className="space-y-2">
                {[
                  { value: 'easy', label: 'Easy', description: 'Perfect for beginners' },
                  { value: 'medium', label: 'Medium', description: 'Moderate challenge' },
                  { value: 'hard', label: 'Hard', description: 'Expert level' },
                  { value: 'mixed', label: 'Mixed', description: 'Variety of difficulties' },
                ].map(option => (
                  <label key={option.value} className="flex items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="difficulty"
                      value={option.value}
                      checked={selectedDifficulty === option.value}
                      onChange={(e) => setSelectedDifficulty(e.target.value)}
                      className="mr-3 text-blue-600"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{option.label}</div>
                      <div className="text-sm text-gray-500">{option.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
            
            <button
              onClick={handleStartQuiz}
              className="w-full inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white text-lg font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              <Play className="w-6 h-6 mr-3" />
              Start Quiz
            </button>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mt-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Quiz Features</h2>
            <p className="text-gray-600">What makes our quiz special</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">10</div>
              <div className="text-gray-600">Questions per quiz</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">4</div>
              <div className="text-gray-600">Answer choices</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">∞</div>
              <div className="text-gray-600">Unlimited attempts</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">📊</div>
              <div className="text-gray-600">Detailed results</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;