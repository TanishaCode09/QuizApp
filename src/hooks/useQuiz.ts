import { useState, useEffect } from 'react';
import { Question, UserAnswer, QuizState, QuizStats } from '../types/quiz';
import { fetchTriviaQuestions } from '../services/triviaApi';

export const useQuiz = () => {
  const [quizState, setQuizState] = useState<QuizState>({
    questions: [],
    currentQuestionIndex: 0,
    userAnswers: [],
    isCompleted: false,
    score: 0,
    totalQuestions: 0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const initializeQuiz = async (amount: number = 10) => {
    setLoading(true);
    setError(null);
    
    try {
      const questions = await fetchTriviaQuestions(amount);

      setQuizState({
        questions,
        currentQuestionIndex: 0,
        userAnswers: [],
        isCompleted: false,
        score: 0,
        totalQuestions: questions.length,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load questions from API. Please check your internet connection and try again.');
      console.error('Quiz initialization error:', err);
    } finally {
      setLoading(false);
    }
  };

  const answerQuestion = (selectedAnswer: string) => {
    const currentQuestion = quizState.questions[quizState.currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

    const userAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect,
    };

    setQuizState(prev => ({
      ...prev,
      userAnswers: [...prev.userAnswers, userAnswer],
      score: prev.score + (isCorrect ? 1 : 0),
    }));
  };

  const nextQuestion = () => {
    setQuizState(prev => {
      const nextIndex = prev.currentQuestionIndex + 1;
      const isCompleted = nextIndex >= prev.questions.length;

      return {
        ...prev,
        currentQuestionIndex: nextIndex,
        isCompleted,
      };
    });
  };

  const previousQuestion = () => {
    setQuizState(prev => ({
      ...prev,
      currentQuestionIndex: Math.max(0, prev.currentQuestionIndex - 1),
    }));
  };

  const resetQuiz = () => {
    setQuizState(prev => ({
      ...prev,
      currentQuestionIndex: 0,
      userAnswers: [],
      isCompleted: false,
      score: 0,
    }));
    setError(null);
  };

  const getQuizStats = (): QuizStats => {
    const { score, totalQuestions } = quizState;
    return {
      totalQuestions,
      correctAnswers: score,
      incorrectAnswers: totalQuestions - score,
      score,
      percentage: Math.round((score / totalQuestions) * 100),
    };
  };

  const getCurrentQuestion = () => {
    return quizState.questions[quizState.currentQuestionIndex];
  };

  const hasAnsweredCurrentQuestion = () => {
    const currentQuestion = getCurrentQuestion();
    return currentQuestion && quizState.userAnswers.some(
      answer => answer.questionId === currentQuestion.id
    );
  };

  const getCurrentAnswer = () => {
    const currentQuestion = getCurrentQuestion();
    return currentQuestion ? quizState.userAnswers.find(
      answer => answer.questionId === currentQuestion.id
    ) : null;
  };

  return {
    quizState,
    loading,
    error,
    initializeQuiz,
    answerQuestion,
    nextQuestion,
    previousQuestion,
    resetQuiz,
    getQuizStats,
    getCurrentQuestion,
    hasAnsweredCurrentQuestion,
    getCurrentAnswer,
  };
};