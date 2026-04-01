'use client';

import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import InlineQuiz from '@/components/inlineQuiz';

// 公開したCSVのURL（必要に応じて配列にURLを増やせます）
const SHEET_URLS = [
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSlPti4_QWErH7AWb1OaPTcE0bTOUToX934c-xBWnbwue4AhQW5vv0JWb7pwUk8kA_eZtxCEVGsbtkP/pub?gid=2002394060&single=true&output=csv"
];

interface QuizItem {
  id: string;
  sentenceBefore: string;
  sentenceAfter: string;
  correctAnswers: string[];
  placeholder: string;
  nominative: string;
  translation: string;
}

export default function DynamicQuizPage() {
  const [quizzes, setQuizzes] = useState<QuizItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllSheets = async () => {
      try {
        const responses = await Promise.all(SHEET_URLS.map(url => fetch(url)));
        const csvTexts = await Promise.all(responses.map(res => res.text()));

        let allParsedRows: QuizItem[] = [];

        csvTexts.forEach((csvText, sheetIndex) => {
          Papa.parse(csvText, {
            header: false,
            skipEmptyLines: true,
            complete: (results) => {
              const rows = results.data.slice(1); // 1行目（ヘッダー）を飛ばす

              const sheetData: QuizItem[] = rows.map((row: any, rowIndex: number) => {
                const sentenceBefore = (row[0] || "").trim();
                const target = (row[1] || "").trim();
                const sentenceAfter = (row[2] || "").trim();
                const placeholder = (row[3] || "").trim();
                const nominative = (row[4] || "").trim(); // 新しく追加
                const translation = (row[5] || "").trim(); // インデックスを 4 -> 5 へ変更

                return {
                  id: `quiz-${sheetIndex}-${rowIndex}`,
                  sentenceBefore,
                  sentenceAfter,
                  correctAnswers: [target],
                  placeholder,
                  nominative, // 追加
                  translation,
                };
              }).filter(item => item.correctAnswers[0] !== "");

              allParsedRows = [...allParsedRows, ...sheetData];

              // 全てのシートの処理が終わったら状態を更新
              if (sheetIndex === SHEET_URLS.length - 1) {
                // ランダムに10件抽出
                const shuffledTen = allParsedRows
                  .sort(() => Math.random() - 0.5)
                  .slice(0);

                setQuizzes(shuffledTen);
                setLoading(false);
              }
            }
          });
        });
      } catch (error) {
        console.error("Failed to fetch sheets:", error);
        setLoading(false);
      }
    };

    fetchAllSheets();
  }, []);

  if (loading) return <div className="p-10 text-center text-gray-500">Loading questions...</div>;

  return (
    <main className="p-10 max-w-3xl mx-auto leading-loose">
      <h1 className="text-2xl font-bold mb-8 border-b pb-4">Vocabulary Quiz: 5. Kuhu Sa Lähed?</h1>

      <ol className="list-decimal ml-6 space-y-4">
        {quizzes.map((quiz) => (
          <li key={quiz.id} className="pl-2 border-b border-gray-50 pb-4">
            <InlineQuiz
              sentenceBefore={quiz.sentenceBefore}
              sentenceAfter={quiz.sentenceAfter}
              correctAnswers={quiz.correctAnswers}
              placeholder={quiz.placeholder}
              translation={quiz.translation}
              nominative={quiz.nominative} // ← これを忘れずに！
            />
          </li>
        ))}
      </ol>
    </main>
  );
}