'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createQuiz } from '../api';
import type { CreateQuizRequest, QuestionType } from '../types/quiz';
import { ArrowLeftIcon, TrashIcon } from '@phosphor-icons/react';
import Button from '@/app/components/button';

const QUESTION_TYPES: { label: string; value: QuestionType }[] = [
  { label: 'Boolean (True/False)', value: 'BOOLEAN' },
  { label: 'Input (Short Text)', value: 'INPUT' },
  { label: 'Checkbox (Multiple Choice)', value: 'CHECKBOX' },
];

function emptyQuestion(): Omit<
  CreateQuizRequest['questions'][number],
  'type'
> & { type: QuestionType } {
  return {
    text: '',
    type: 'BOOLEAN',
    correctAnswer: '',
    options: [
      { text: 'True', isCorrect: false },
      { text: 'False', isCorrect: false },
    ],
  };
}

export default function CreateQuizPage() {
  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState([emptyQuestion()]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleQuestionChange = (
    idx: number,
    field: string,
    value: string | QuestionType
  ) => {
    setQuestions((qs) => {
      const copy = [...qs];
      copy[idx] = { ...copy[idx], [field]: value };
      if (field === 'type') {
        if (value === 'BOOLEAN') {
          copy[idx].options = [
            { text: 'True', isCorrect: false },
            { text: 'False', isCorrect: false },
          ];
          copy[idx].correctAnswer = '';
        } else if (value === 'INPUT') {
          copy[idx].options = [];
          copy[idx].correctAnswer = '';
        } else if (value === 'CHECKBOX') {
          copy[idx].options = [
            { text: '', isCorrect: false },
            { text: '', isCorrect: false },
          ];
          copy[idx].correctAnswer = '';
        }
      }
      return copy;
    });
  };

  const handleOptionChange = (
    qIdx: number,
    oIdx: number,
    field: string,
    value: string | boolean
  ) => {
    setQuestions((qs) => {
      const copy = [...qs];
      const options = copy[qIdx].options ? [...copy[qIdx].options] : [];
      options[oIdx] = { ...options[oIdx], [field]: value };
      copy[qIdx].options = options;
      return copy;
    });
  };

  const addQuestion = () => setQuestions((qs) => [...qs, emptyQuestion()]);

  const removeQuestion = (idx: number) =>
    setQuestions((qs) => (qs.length > 1 ? qs.filter((_, i) => i !== idx) : qs));

  const addOption = (qIdx: number) => {
    setQuestions((qs) => {
      const copy = [...qs];
      copy[qIdx].options = [
        ...(copy[qIdx].options || []),
        { text: '', isCorrect: false },
      ];
      return copy;
    });
  };
  const removeOption = (qIdx: number, oIdx: number) => {
    setQuestions((qs) => {
      const copy = [...qs];
      if (copy[qIdx].options && copy[qIdx].options.length > 2) {
        copy[qIdx].options = copy[qIdx].options.filter((_, i) => i !== oIdx);
      }
      return copy;
    });
  };

  const handleBooleanCorrect = (qIdx: number, value: 'True' | 'False') => {
    setQuestions((qs) => {
      const copy = [...qs];
      copy[qIdx].options = copy[qIdx].options?.map((opt) => ({
        ...opt,
        isCorrect: opt.text === value,
      }));
      return copy;
    });
  };

  const handleCheckboxCorrect = (
    qIdx: number,
    oIdx: number,
    checked: boolean
  ) => {
    setQuestions((qs) => {
      const copy = [...qs];
      if (copy[qIdx].options) {
        copy[qIdx].options[oIdx].isCorrect = checked;
      }
      return copy;
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const payload: CreateQuizRequest = {
        title,
        questions: questions.map((q) => {
          if (q.type === 'BOOLEAN' || q.type === 'CHECKBOX') {
            return {
              text: q.text,
              type: q.type,
              options: q.options,
            };
          } else {
            return {
              text: q.text,
              type: q.type,
              correctAnswer: q.correctAnswer,
            };
          }
        }),
      };
      await createQuiz(payload);
      router.push('/quizzes');
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message || 'Failed to create quiz');
      } else {
        setError('Failed to create quiz');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4">
      <h1 className="text-4xl font-bold mb-10 text-zinc-50 tracking-tight text-center">
        Create Quiz
      </h1>
      <Button href="/quizzes" className="justify-end">
        <ArrowLeftIcon />
        Back to Quizzes
      </Button>
      <form onSubmit={handleSubmit} className="w-full max-w-xl space-y-8">
        <div className="bg-zinc-800 border border-zinc-700 rounded-xl shadow-lg p-6 mb-4">
          <label className="block text-lg font-semibold mb-3 text-zinc-200">
            Quiz Title
          </label>
          <input
            type="text"
            className="border border-zinc-700 rounded-lg px-4 py-2 w-full bg-zinc-900 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-500 placeholder-zinc-500"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Enter quiz title..."
          />
        </div>
        <div className="bg-zinc-800 border border-zinc-700 rounded-xl shadow-lg p-6 mb-4">
          <label className="block text-lg font-semibold mb-3 text-zinc-200">
            Questions
          </label>
          <div className="space-y-8">
            {questions.map((q, idx) => (
              <div
                key={idx}
                className="bg-zinc-900 rounded-xl shadow-md p-6 relative border border-zinc-700"
              >
                <button
                  type="button"
                  className="absolute top-4 right-4 text-red-500 hover:text-red-700 transition"
                  onClick={() => removeQuestion(idx)}
                  disabled={questions.length === 1}
                  title="Remove question"
                >
                  <TrashIcon />
                </button>
                <div className="mb-4">
                  <label className="block text-base font-medium mb-2 text-zinc-200">
                    Question Text
                  </label>
                  <input
                    type="text"
                    className="border text-zinc-200 border-zinc-700 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-zinc-500"
                    value={q.text}
                    onChange={(e) =>
                      handleQuestionChange(idx, 'text', e.target.value)
                    }
                    required
                    placeholder="Enter question..."
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-base font-medium mb-2 text-zinc-200">
                    Type
                  </label>
                  <select
                    className="border border-zinc-700 text-zinc-200 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-zinc-500"
                    value={q.type}
                    onChange={(e) =>
                      handleQuestionChange(
                        idx,
                        'type',
                        e.target.value as QuestionType
                      )
                    }
                  >
                    {QUESTION_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
                {q.type === 'BOOLEAN' && (
                  <div className="mb-4">
                    <label className="block text-base font-medium mb-2 text-zinc-200">
                      Correct Answer
                    </label>
                    <div className="flex gap-6">
                      {['True', 'False'].map((val) => (
                        <label
                          key={val}
                          className="flex items-center gap-2 text-zinc-100"
                        >
                          <input
                            type="radio"
                            name={`boolean-correct-${idx}`}
                            checked={
                              q.options?.find((o) => o.text === val)
                                ?.isCorrect || false
                            }
                            onChange={() =>
                              handleBooleanCorrect(idx, val as 'True' | 'False')
                            }
                            className="accent-blue-600"
                          />
                          {val}
                        </label>
                      ))}
                    </div>
                  </div>
                )}
                {q.type === 'INPUT' && (
                  <div className="mb-4">
                    <label className="block text-base font-medium mb-2 text-zinc-200">
                      Correct Answer
                    </label>
                    <input
                      type="text"
                      className="border border-zinc-700 text-zinc-200 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-zinc-500"
                      value={q.correctAnswer || ''}
                      onChange={(e) =>
                        handleQuestionChange(
                          idx,
                          'correctAnswer',
                          e.target.value
                        )
                      }
                      required
                      placeholder="Enter correct answer..."
                    />
                  </div>
                )}
                {q.type === 'CHECKBOX' && (
                  <div className="mb-4">
                    <label className="block text-base font-medium mb-2 text-zinc-200">
                      Options
                    </label>
                    <div className="space-y-3">
                      {q.options?.map((opt, oIdx) => (
                        <div key={oIdx} className="flex items-center gap-3">
                          <input
                            type="text"
                            className="border border-zinc-700 rounded-lg px-3 py-2 w-2/3 focus:outline-none focus:ring-2 focus:ring-zinc-500"
                            value={opt.text}
                            onChange={(e) =>
                              handleOptionChange(
                                idx,
                                oIdx,
                                'text',
                                e.target.value
                              )
                            }
                            required
                            placeholder={`Option ${oIdx + 1}`}
                          />
                          <label className="flex items-center gap-2 text-zinc-200">
                            <input
                              type="checkbox"
                              checked={opt.isCorrect}
                              onChange={(e) =>
                                handleCheckboxCorrect(
                                  idx,
                                  oIdx,
                                  e.target.checked
                                )
                              }
                              className="accent-green-400"
                            />
                            Correct
                          </label>
                          <button
                            type="button"
                            className="text-red-500 hover:text-red-700 px-2 py-1 rounded transition cursor-pointer"
                            onClick={() => removeOption(idx, oIdx)}
                            disabled={q.options && q.options.length <= 2}
                            title="Remove option"
                          >
                            <TrashIcon />
                          </button>
                        </div>
                      ))}
                      <Button onClick={() => addOption(idx)}>Add option</Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <Button onClick={addQuestion}>Add question</Button>
          </div>
        </div>
        {error && (
          <div className="text-red-500 text-center font-semibold">{error}</div>
        )}
        <button
          type="submit"
          className="w-full bg-zinc-100 text-zinc-900 px-6 py-3 rounded-xl text-lg shadow-md cursor-pointer transition hover:bg-zinc-200"
          disabled={submitting}
        >
          {submitting ? 'Submitting...' : 'Create Quiz'}
        </button>
      </form>
    </div>
  );
}
