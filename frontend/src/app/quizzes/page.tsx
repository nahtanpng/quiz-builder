'use client';

import React from 'react';
import Link from 'next/link';
import type { QuizResponse } from './types/quiz';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { PlusIcon, TrashSimpleIcon } from '@phosphor-icons/react';
import { fetchQuizzes, deleteQuiz } from './api';
import Button from '../components/button';

export default function QuizzesPage() {
  const queryClient = useQueryClient();
  const { data: quizzes = [], isLoading } = useQuery<QuizResponse[]>({
    queryKey: ['quizzes'],
    queryFn: fetchQuizzes,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteQuiz,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizzes'] });
    },
  });

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4">
      <h1 className="text-4xl font-bold mb-10 text-zinc-50 tracking-tight">
        Quiz List
      </h1>
      <Button href="/quizzes/create" className="justify-end">
        <PlusIcon />
        Create a quiz
      </Button>

      <div className="w-full max-w-xl space-y-4">
        {isLoading ? (
          <div className="text-center text-zinc-400 animate-pulse">
            Loading...
          </div>
        ) : quizzes.length === 0 ? (
          <div className="text-center text-zinc-400">No quizzes found.</div>
        ) : (
          quizzes.map((quiz: QuizResponse) => (
            <div
              key={quiz.id}
              className="flex items-center justify-between bg-zinc-800 text-zinc-200 hover:bg-zinc-700 hover:text-zinc-50 border border-zinc-700 rounded-xl shadow-lg p-5 transition-all group"
            >
              <Link href={`/quizzes/${quiz.id}`} className="flex-1">
                <span className="font-semibold text-xl text-zinc-50 group-hover:text-zinc-200 transition-colors">
                  {quiz.title}
                </span>
                <span className="ml-4 text-sm text-zinc-400">
                  {quiz.questions.length} questions
                </span>
              </Link>
              <button
                onClick={() => deleteMutation.mutate(String(quiz.id))}
                className="ml-4 text-zinc-500 hover:text-red-500 p-2 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 cursor-pointer"
                aria-label="Delete quiz"
                disabled={deleteMutation.isPending}
              >
                <TrashSimpleIcon size={22} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
