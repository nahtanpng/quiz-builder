import type { QuizResponse } from './types/quiz';

import type { CreateQuizRequest } from './types/quiz';

export async function createQuiz(data: CreateQuizRequest) {
  const res = await fetch('http://localhost:8080/quizzes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create quiz');
  return res.json();
}

export async function fetchQuiz(id: string): Promise<QuizResponse> {
  const res = await fetch(`http://localhost:8080/quizzes/${id}`);
  if (!res.ok) throw new Error('Failed to fetch quiz');
  return res.json();
}

export async function fetchQuizzes(): Promise<QuizResponse[]> {
  const res = await fetch('http://localhost:8080/quizzes');
  if (!res.ok) throw new Error('Failed to fetch quizzes');
  return res.json();
}

export async function deleteQuiz(id: string): Promise<string> {
  const res = await fetch(`http://localhost:8080/quizzes/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete quiz');
  return id;
}
