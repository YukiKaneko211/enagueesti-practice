'use client';

import { useState, FormEvent } from 'react';

interface InlineQuizProps {
  sentenceBefore: string;
  sentenceAfter: string;
  correctAnswers: string[];
  placeholder?: string;
}

export default function InlineQuiz({
  sentenceBefore,
  sentenceAfter,
  correctAnswers,
  placeholder = "???"
}: InlineQuizProps) {
  const [userInput, setUserInput] = useState('');
  const [status, setStatus] = useState<'none' | 'correct' | 'incorrect'>('none');
  const [isLoading, setIsLoading] = useState(false);

  const checkAnswer = (e: FormEvent) => {
    e.preventDefault();
    const trimmedInput = userInput.trim();
    if (trimmedInput.length === 0) return;

    const isCorrect = correctAnswers.some(
      (answer) => answer.toLowerCase() === trimmedInput.toLowerCase()
    );
    setStatus(isCorrect ? 'correct' : 'incorrect');
  };

  const handlePlayAudio = async () => {
    const fullText = `${sentenceBefore} ${userInput} ${sentenceAfter}`.trim();
    setIsLoading(true);

    try {
      // エンドポイントを /v2 に修正
      const response = await fetch('https://api.tartunlp.ai/text-to-speech/v2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: fullText,
          speaker: 'mari',
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`TTS API error: ${JSON.stringify(errorData)}`);
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.play();
    } catch (error) {
      console.error("Audio playback failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const bgClass =
    status === 'none' ? 'bg-transparent' :
      status === 'correct' ? 'bg-[#befcd8ff]' :
        'bg-[#ffc7c7ff]';

  return (
    // inline-flex で文章の中に自然に溶け込ませる
    <div className="inline-flex items-center">
      <form onSubmit={checkAnswer} className="inline-flex items-center">
        <input
          type="text"
          value={userInput}
          onChange={(e) => {
            setUserInput(e.target.value);
            if (status !== 'none') setStatus('none');
          }}
          placeholder={placeholder}
          className={`mx-1 w-40 ${bgClass} border-t-0 border-x-0 border-b-2 border-gray-400 focus:border-blue-500 focus:ring-0 px-1 py-0 text-center outline-none transition-all duration-300 rounded-t-sm`}
        />
        <button type="submit" className="hidden">Submit</button>
      </form>

      {/* sentenceAfter のテキストを表示した直後にボタンを置く設計 */}
      <span className="ml-1">{sentenceAfter}</span>

      {/* 回答後にのみ表示される再生ボタン */}
      {status !== 'none' && (
        <button
          onClick={handlePlayAudio}
          disabled={isLoading}
          className="ml-2 p-1 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50 flex-shrink-0"
          title="Listen"
        >
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
            </svg>
          )}
        </button>
      )}
    </div>
  );
}