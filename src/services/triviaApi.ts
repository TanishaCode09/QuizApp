interface TriviaApiResponse {
  response_code: number;
  results: TriviaApiQuestion[];
}

interface TriviaApiQuestion {
  category: string;
  type: string;
  difficulty: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

import { Question } from '../types/quiz';

const TRIVIA_API_URL = 'https://opentdb.com/api.php';

// Decode HTML entities
const decodeHtml = (html: string): string => {
  const txt = document.createElement('textarea');
  txt.innerHTML = html;
  return txt.value;
};

// Shuffle array using Fisher-Yates algorithm
const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const fetchTriviaQuestions = async (
  amount: number = 10,
  difficulty?: string,
  category?: string
): Promise<Question[]> => {
  try {
    const params = new URLSearchParams({
      amount: amount.toString(),
      type: 'multiple',
    });

    if (difficulty) params.append('difficulty', difficulty);
    if (category) params.append('category', category);

    const response = await fetch(`${TRIVIA_API_URL}?${params}`);
    
    if (!response.ok) {
      if (response.status === 429) {
        throw new Error('Too many requests to the trivia API. Please wait a moment and try again.');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: TriviaApiResponse = await response.json();

    if (data.response_code !== 0) {
      let errorMessage = 'API error occurred';
      switch (data.response_code) {
        case 1:
          errorMessage = 'No results found. Try different parameters.';
          break;
        case 2:
          errorMessage = 'Invalid parameter provided.';
          break;
        case 3:
          errorMessage = 'Token not found.';
          break;
        case 4:
          errorMessage = 'Token empty.';
          break;
        default:
          errorMessage = `API error! response_code: ${data.response_code}`;
      }
      throw new Error(errorMessage);
    }

    return data.results.map((question, index) => {
      const options = shuffleArray([
        question.correct_answer,
        ...question.incorrect_answers,
      ]);

      return {
        id: `q_${index + 1}`,
        question: decodeHtml(question.question),
        options: options.map(decodeHtml),
        correctAnswer: decodeHtml(question.correct_answer),
        category: question.category,
        difficulty: question.difficulty as 'easy' | 'medium' | 'hard',
      };
    });
  } catch (error) {
    console.error('Failed to fetch trivia questions:', error);
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to load questions from API. Please check your internet connection.');
  }
};