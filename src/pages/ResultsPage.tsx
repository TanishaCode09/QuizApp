import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Trophy, RotateCcw, CheckCircle, XCircle, Target } from 'lucide-react';
import { QuizState, QuizStats } from '../types/quiz';

const ResultsPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const state = location.state as { quizState: QuizState; stats: QuizStats } | null;
  
  if (!state) {
    navigate('/');
    return null;
  }

  const { quizState, stats } = state;

  const handleRestart = () => {
    navigate('/');
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreMessage = (percentage: number) => {
    if (percentage >= 90) return 'Outstanding! 🌟';
    if (percentage >= 80) return 'Excellent work! 🎉';
    if (percentage >= 70) return 'Great job! 👏';
    if (percentage >= 60) return 'Good effort! 👍';
    if (percentage >= 50) return 'Keep practicing! 📚';
    return 'Better luck next time! 💪';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-10 h-10 text-yellow-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz Complete!</h1>
          <p className="text-gray-600">{getScoreMessage(stats.percentage)}</p>
        </div>

        {/* Score Summary */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="text-center mb-8">
            <div className={`text-6xl font-bold mb-2 ${getScoreColor(stats.percentage)}`}>
              {stats.percentage}%
            </div>
            <div className="text-xl text-gray-600 mb-4">
              You scored {stats.score} out of {stats.totalQuestions}
            </div>
            
            <div className="flex justify-center space-x-8 mt-6">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-green-600 font-medium">
                  {stats.correctAnswers} Correct
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <XCircle className="w-5 h-5 text-red-600" />
                <span className="text-red-600 font-medium">
                  {stats.incorrectAnswers} Incorrect
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Target className="w-5 h-5 text-blue-600" />
                <span className="text-blue-600 font-medium">
                  {stats.totalQuestions} Total
                </span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
            <div
              className={`h-4 rounded-full transition-all duration-1000 ease-out ${
                stats.percentage >= 80 
                  ? 'bg-green-500' 
                  : stats.percentage >= 60 
                  ? 'bg-yellow-500' 
                  : 'bg-red-500'
              }`}
              style={{ width: `${stats.percentage}%` }}
            />
          </div>
        </div>

        {/* Detailed Results */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Detailed Results</h2>
          
          <div className="space-y-6">
            {quizState.questions.map((question, index) => {
              const userAnswer = quizState.userAnswers.find(
                answer => answer.questionId === question.id
              );
              const isCorrect = userAnswer?.isCorrect ?? false;

              return (
                <div key={question.id} className="border rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <span className="text-sm font-medium text-gray-500 mr-2">
                          Question {index + 1}
                        </span>
                        {question.category && (
                          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                            {question.category}
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-3">
                        {question.question}
                      </h3>
                    </div>
                    <div className="flex-shrink-0 ml-4">
                      {isCorrect ? (
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-600" />
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center">
                      <span className="text-sm text-gray-600 w-24">Your answer:</span>
                      <span className={`font-medium ${
                        isCorrect ? 'text-green-700' : 'text-red-700'
                      }`}>
                        {userAnswer?.selectedAnswer || 'No answer'}
                      </span>
                    </div>
                    
                    {!isCorrect && (
                      <div className="flex items-center">
                        <span className="text-sm text-gray-600 w-24">Correct answer:</span>
                        <span className="font-medium text-green-700">
                          {question.correctAnswer}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Restart Button */}
        <div className="text-center">
          <button
            onClick={handleRestart}
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white text-lg font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            <RotateCcw className="w-5 h-5 mr-3" />
            Take Another Quiz
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;