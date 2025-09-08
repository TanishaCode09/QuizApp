import React, { useState } from 'react';
import { Question } from '../types/quiz';

interface QuestionCardProps {
  question: Question;
  onAnswer: (selectedAnswer: string) => void;
  selectedAnswer?: string;
  isAnswered: boolean;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ 
  question, 
  onAnswer, 
  selectedAnswer, 
  isAnswered 
}) => {
  const [currentSelection, setCurrentSelection] = useState<string>(selectedAnswer || '');

  const handleOptionSelect = (option: string) => {
    if (isAnswered) return; // Prevent changing answer after submission
    
    setCurrentSelection(option);
    onAnswer(option);
  };

  const getOptionClassName = (option: string) => {
    const baseClasses = "w-full p-4 text-left rounded-lg border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2";
    
    if (isAnswered) {
      if (option === question.correctAnswer) {
        return `${baseClasses} bg-green-50 border-green-500 text-green-800 cursor-not-allowed`;
      }
      if (option === selectedAnswer && option !== question.correctAnswer) {
        return `${baseClasses} bg-red-50 border-red-500 text-red-800 cursor-not-allowed`;
      }
      return `${baseClasses} bg-gray-50 border-gray-300 text-gray-500 cursor-not-allowed`;
    }
    
    if (currentSelection === option) {
      return `${baseClasses} bg-blue-50 border-blue-500 text-blue-800 hover:bg-blue-100`;
    }
    
    return `${baseClasses} bg-white border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 cursor-pointer`;
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl w-full">
      <div className="mb-6">
        {question.category && (
          <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-600 bg-blue-100 rounded-full mb-4">
            {question.category}
          </span>
        )}
        
        <h2 className="text-xl font-semibold text-gray-900 leading-relaxed">
          {question.question}
        </h2>
        
        {question.difficulty && (
          <div className="flex items-center mt-3">
            <span className="text-sm text-gray-500 mr-2">Difficulty:</span>
            <span className={`text-xs font-medium px-2 py-1 rounded ${
              question.difficulty === 'easy' 
                ? 'bg-green-100 text-green-700'
                : question.difficulty === 'medium'
                ? 'bg-yellow-100 text-yellow-700'  
                : 'bg-red-100 text-red-700'
            }`}>
              {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
            </span>
          </div>
        )}
      </div>

      <div className="space-y-3">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleOptionSelect(option)}
            className={getOptionClassName(option)}
            disabled={isAnswered}
          >
            <span className="font-medium mr-3 text-gray-400">
              {String.fromCharCode(65 + index)}.
            </span>
            {option}
          </button>
        ))}
      </div>

      {isAnswered && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center">
            {selectedAnswer === question.correctAnswer ? (
              <div className="text-green-700">
                <strong>Correct!</strong> Well done.
              </div>
            ) : (
              <div className="text-red-700">
                <strong>Incorrect.</strong> The correct answer was: <strong>{question.correctAnswer}</strong>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;