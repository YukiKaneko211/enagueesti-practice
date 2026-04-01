'use client';

import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import CSVQuiz from '@/components/CSVquiz';

// 公開したCSVのURL
const SHEET_URLS = [
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTkjfeKqyQQ6bj-SfLKsIn9BiuT0x-DehRH4M2jgmNyBjiEJhm6AyWZGlrkOaqbrHfQy0IDLZvHl8Qo/pub?output=csv", // シート2
];

interface QuizItem {
  id: string;
  english: string;
  estonian: string;
  // targetWord を削除（または targetWord?: string; としても良いですが、使わないなら削除がベスト）
  sentenceBefore: string;
  sentenceAfter: string;
  correctAnswers: string[]; // 型を any[] ではなく string[] に明示
}

export default function DynamicQuizPage() {
  const [quizzes, setQuizzes] = useState<QuizItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllSheets = async () => {
      try {
        // 1. すべてのシートを同時にフェッチ
        const responses = await Promise.all(SHEET_URLS.map(url => fetch(url)));
        const csvTexts = await Promise.all(responses.map(res => res.text()));

        let allParsedRows: QuizItem[] = [];

        // 2. 各CSVテキストをパースして一つの配列にまとめる
        csvTexts.forEach((csvText, sheetIndex) => {
          Papa.parse(csvText, {
            header: false,
            skipEmptyLines: true,
            complete: (results) => {
              const rows = results.data.slice(1); // ヘッダー除外
              const sheetData = rows.map((row: any, rowIndex: number) => ({
                id: `sheet${sheetIndex}-row${rowIndex}`,
                english: (row[2] || "").trim(),
                estonian: (row[3] || "").trim(),
                sentenceBefore: "",
                sentenceAfter: "",
                correctAnswers: [(row[3] || "").trim()],
              })).filter(item => item.estonian !== "");

              allParsedRows = [...allParsedRows, ...sheetData];

              // すべてのシートのパースが終わったか確認
              if (sheetIndex === SHEET_URLS.length - 1) {
                // 3. シャッフルして先頭10件をピックアップ
                const shuffledTen = allParsedRows
                  .sort(() => Math.random() - 0.5)
                  .slice(0, 10);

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
      <h1 className="text-2xl font-bold mb-8 border-b pb-4">Speakly Practice</h1>

      <ol className="list-decimal ml-10 space-y-12">
        {quizzes.map((quiz) => (
          <li key={quiz.id} className="pl-4">
            <div className="flex flex-col">
              <span className="text-sm text-blue-600 font-semibold mb-2">
                {quiz.english}
              </span>

              <div className="text-lg">
                <CSVQuiz
                  sentenceBefore={quiz.sentenceBefore}
                  sentenceAfter={quiz.sentenceAfter}
                  correctAnswers={quiz.correctAnswers}
                  placeholder="..."
                />
              </div>

              {/* 念のため正解（全文）を薄く表示 
              
              <p className="text-xs text-gray-300 mt-2 italic hover:text-gray-500 transition-colors cursor-default">
                Full: {quiz.estonian}
              </p>
              */}
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}