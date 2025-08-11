export type QuestionType = 'BOOLEAN' | 'INPUT' | 'CHECKBOX';

export interface CreateOptionRequest {
  text: string;
  isCorrect: boolean;
}

export interface CreateQuestionRequest {
  text: string;
  type: QuestionType;
  correctAnswer?: string;
  options?: CreateOptionRequest[];
}

export interface CreateQuizRequest {
  title: string;
  questions: CreateQuestionRequest[];
}
export interface QuizResponse {
  id: number;
  title: string;
  createdAt: string;
  questions: QuestionResponse[];
}

export interface QuestionResponse {
  id: number;
  quizId: number;
  text: string;
  type: string;
  correctAnswer: string | null;
  options: OptionResponse[];
}

export interface OptionResponse {
  id: number;
  questionId: number;
  text: string;
  isCorrect: boolean;
}
