import React from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';

interface QuizNavigationProps {
  currentIndex: number;
  totalQuestions: number;
  hasAnswered: boolean;
  onNext: () => void;
  onPrevious?: () => void;
  onFinish: () => void;
  isLastQuestion: boolean;
}

const QuizNavigation: React.FC<QuizNavigationProps> = ({
  currentIndex,
  totalQuestions,
  hasAnswered,
  onNext,
  onPrevious,
  onFinish,
  isLastQuestion,
}) => {
  return (
    <div className="flex justify-between items-center w-full max-w-2xl mt-8">
      {/* Previous Button */}
      <div>
        {onPrevious && currentIndex > 0 ? (
          <button
            onClick={onPrevious}
            className="inline-flex items-center px-4 py-2 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Previous
          </button>
        ) : (
          <div /> // Empty div to maintain spacing
        )}
      </div>

      {/* Current Question Indicator */}
      <div className="text-sm text-gray-500 font-medium">
        {currentIndex + 1} of {totalQuestions}
      </div>

      {/* Next/Finish Button */}
      <div>
        {isLastQuestion ? (
          <button
            onClick={onFinish}
            disabled={!hasAnswered}
            className={`inline-flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              hasAnswered
                ? 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500 shadow-lg hover:shadow-xl'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4 mr-2" />
            Finish Quiz
          </button>
        ) : (
          <button
            onClick={onNext}
            disabled={!hasAnswered}
            className={`inline-flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              hasAnswered
                ? 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-lg hover:shadow-xl'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Next Question
            <ChevronRight className="w-4 h-4 ml-2" />
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizNavigation;