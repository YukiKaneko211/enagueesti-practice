'use client';

import { useState, FormEvent } from 'react';

interface QuizProps {
  question: string;
  correctAnswers: string[];
}

export default function Quiz({ question, correctAnswers }: QuizProps) {
  const [userInput, setUserInput] = useState('');
  const [status, setStatus] = useState<'none' | 'correct' | 'incorrect'>('none');

  const checkAnswer = (e: FormEvent) => {
    e.preventDefault();
    const trimmedInput = userInput.trim();
    if (trimmedInput.length === 0) return;

    const isCorrect = correctAnswers.some(
      (answer) => answer.toLowerCase() === trimmedInput.toLowerCase()
    );
    setStatus(isCorrect ? 'correct' : 'incorrect');
  };

  // 状態に応じたクラスの切り替え
  const bgClass =
    status === 'none' ? 'bg-white' :
      status === 'correct' ? 'bg-[#befcd8ff]' :
        'bg-[#ffc7c7ff]';

  return (
    <form
      onSubmit={checkAnswer}
      className={`p-6 rounded-lg border border-[#eaeaea] mb-4 transition-colors duration-300 min-h-[160px] ${bgClass}`}
    >
      <p className="font-bold text-gray-800">Q: {question}</p>

      <div className="flex gap-[10px] mt-[10px]">
        <input
          type="text"
          value={userInput}
          onChange={(e) => {
            setUserInput(e.target.value);
            if (status !== 'none') setStatus('none');
          }}
          placeholder="Type your answer"
          className="p-2 flex-1 border border-gray-300 rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 cursor-pointer border border-[#eaeaea] rounded bg-white hover:bg-gray-50 active:bg-gray-100 transition-colors"
        >
          Submit
        </button>
      </div>

      <p className={`mt-[15px] font-bold h-[1.5em] leading-[1.5em] ${status === 'none' ? 'invisible' : 'visible'
        } ${status === 'correct' ? 'text-green-600' : 'text-red-600'
        }`}>
        {status === 'correct' ? 'Correct!' : 'Incorrect!'}
      </p>
    </form>
  );
}