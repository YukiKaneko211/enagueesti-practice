'use client';

import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import InlineQuiz from '@/components/inlineQuiz';

interface QuizItem {
  id: string;
  sentenceBefore: string;
  sentenceAfter: string;
  correctAnswers: string[];
  placeholder: string;
  nominative: string;
  translation: string;
}

interface QuizLayoutProps {
  title: string;
  sheetUrl: string;
}

export default function QuizLayout({ title, sheetUrl }: QuizLayoutProps) {
  const [quizzes, setQuizzes] = useState<QuizItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSheet = async () => {
      try {
        const response = await fetch(sheetUrl);
        const csvText = await response.text();

        Papa.parse(csvText, {
          header: false,
          skipEmptyLines: true,
          complete: (results) => {
            const rows = results.data.slice(1);
            const sheetData: QuizItem[] = rows.map((row: any, rowIndex: number) => {
              const targetRaw = (row[1] || "").trim();
              const correctAnswers = targetRaw.split('/').map((s: string) => s.trim()).filter((s: string) => s !== "");

              return {
                id: `quiz-${rowIndex}`,
                sentenceBefore: (row[0] || "").trim(),
                sentenceAfter: (row[2] || "").trim(),
                correctAnswers: correctAnswers,
                placeholder: (row[3] || "").trim(),
                nominative: (row[4] || "").trim(),
                translation: (row[5] || "").trim(),
              };
            }).filter(item => item.correctAnswers.length > 0);

            // 全件表示、または必要に応じてランダム抽出
            setQuizzes(sheetData.sort(() => Math.random() - 0.5));
            setLoading(false);
          }
        });
      } catch (error) {
        console.error("Failed to fetch sheet:", error);
        setLoading(false);
      }
    };
    fetchSheet();
  }, [sheetUrl]);

  if (loading) return <div className="p-10 text-center text-gray-500">Loading {title}...</div>;

  return (
    <main className="p-10 max-w-3xl mx-auto leading-loose">
      <h1 className="text-2xl font-bold mb-8 border-b pb-4">{title}</h1>
      <ol className="list-decimal ml-6 space-y-4">
        {quizzes.map((quiz) => (
          <li key={quiz.id} className="pl-2 border-b border-gray-50 pb-4">
            <InlineQuiz
              sentenceBefore={quiz.sentenceBefore}
              sentenceAfter={quiz.sentenceAfter}
              correctAnswers={quiz.correctAnswers}
              placeholder={quiz.placeholder}
              translation={quiz.translation}
              nominative={quiz.nominative}
            />
          </li>
        ))}
      </ol>
    </main>
  );
}