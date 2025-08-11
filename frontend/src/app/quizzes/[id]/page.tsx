'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { fetchQuiz } from '../api';
import type {
  QuizResponse,
  QuestionResponse,
  OptionResponse,
} from '../types/quiz';
import Link from 'next/link';
import { ArrowLeftIcon } from '@phosphor-icons/react';
import Button from '@/app/components/button';

export default function QuizDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const { data: quiz, isLoading } = useQuery<QuizResponse | undefined>({
    queryKey: ['quiz', id],
    queryFn: () => fetchQuiz(id),
    enabled: !!id,
  });

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4">
      <Button href="/quizzes">
        <ArrowLeftIcon />
        Back to Quizzes
      </Button>
      {isLoading ? (
        <div className="text-center text-zinc-400 animate-pulse">
          Loading...
        </div>
      ) : !quiz ? (
        <div className="text-center text-zinc-400">Quiz not found.</div>
      ) : (
        <div className="w-full max-w-xl">
          <h1 className="text-4xl font-bold mb-8 text-zinc-50 tracking-tight">
            {quiz.title}
          </h1>
          <div className="space-y-6">
            {quiz.questions.map((q: QuestionResponse) => (
              <div
                key={q.id}
                className="bg-zinc-800/80 border border-zinc-700 rounded-xl p-5"
              >
                <div className="font-semibold text-zinc-200 mb-2">{q.text}</div>
                {q.options.length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {q.options.map((opt: OptionResponse) => (
                      <li key={opt.id} className="text-zinc-300 pl-2">
                        <span
                          className={`inline-block w-2 h-2 rounded-full mr-2 ${
                            opt.isCorrect ? 'bg-green-400' : 'bg-zinc-600'
                          }`}
                        />
                        {opt.text}
                      </li>
                    ))}
                  </ul>
                )}
                {q.correctAnswer && (
                  <div className="mt-2 text-sm text-zinc-500">
                    Correct answer:{' '}
                    <span className="font-mono">{q.correctAnswer}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
