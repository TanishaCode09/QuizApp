import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../hooks/useQuiz';
import QuestionCard from '../components/QuestionCard';
import QuizNavigation from '../components/QuizNavigation';
import ProgressBar from '../components/ProgressBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const QuizPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    quizState,
    loading,
    error,
    initializeQuiz,
    answerQuestion,
    nextQuestion,
    previousQuestion,
    getCurrentQuestion,
    hasAnsweredCurrentQuestion,
    getCurrentAnswer,
  } = useQuiz();

  useEffect(() => {
    if (quizState.questions.length === 0) {
      initializeQuiz(10);
    }
  }, []);

  useEffect(() => {
    if (quizState.isCompleted) {
      navigate('/results', { 
        state: { 
          quizState,
          stats: {
            totalQuestions: quizState.totalQuestions,
            correctAnswers: quizState.score,
            incorrectAnswers: quizState.totalQuestions - quizState.score,
            score: quizState.score,
            percentage: Math.round((quizState.score / quizState.totalQuestions) * 100),
          }
        } 
      });
    }
  }, [quizState.isCompleted, navigate, quizState]);

  const handleAnswer = (selectedAnswer: string) => {
    if (!hasAnsweredCurrentQuestion()) {
      answerQuestion(selectedAnswer);
    }
  };

  const handleNext = () => {
    nextQuestion();
  };

  const handleFinish = () => {
    // Trigger completion
    nextQuestion();
  };

  const handleRetry = () => {
    initializeQuiz(10);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={handleRetry} />;
  }

  if (quizState.questions.length === 0) {
    return <ErrorMessage message="No questions available" onRetry={handleRetry} />;
  }

  const currentQuestion = getCurrentQuestion();
  const currentAnswer = getCurrentAnswer();
  const isAnswered = hasAnsweredCurrentQuestion();
  const isLastQuestion = quizState.currentQuestionIndex === quizState.totalQuestions - 1;

  if (!currentQuestion) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz Challenge</h1>
          <p className="text-gray-600">Test your knowledge with these questions</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <ProgressBar 
            current={quizState.currentQuestionIndex + 1} 
            total={quizState.totalQuestions}
          />
        </div>

        {/* Score Display */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center space-x-6 bg-white px-6 py-3 rounded-lg shadow-sm">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{quizState.score}</div>
              <div className="text-xs text-gray-500">Correct</div>
            </div>
            <div className="w-px h-8 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-600">
                {quizState.userAnswers.length - quizState.score}
              </div>
              <div className="text-xs text-gray-500">Incorrect</div>
            </div>
          </div>
        </div>

        {/* Main Quiz Content */}
        <div className="flex flex-col items-center">
          <QuestionCard
            question={currentQuestion}
            onAnswer={handleAnswer}
            selectedAnswer={currentAnswer?.selectedAnswer}
            isAnswered={isAnswered}
          />

          <QuizNavigation
            currentIndex={quizState.currentQuestionIndex}
            totalQuestions={quizState.totalQuestions}
            hasAnswered={isAnswered}
            onNext={handleNext}
            onPrevious={quizState.currentQuestionIndex > 0 ? previousQuestion : undefined}
            onFinish={handleFinish}
            isLastQuestion={isLastQuestion}
          />
        </div>
      </div>
    </div>
  );
};

export default QuizPage;