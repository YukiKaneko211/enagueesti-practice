import Quiz from '@/components/quiz';

export default function Page() {
  return (
    <main style={{ maxWidth: '600px', padding: '20px' }}>
      <h1>1. Tere!</h1>

      <h2>Greetings</h2>

      <Quiz
        question="Good morning"
        correctAnswers={["Tere hommikust"]}
      />

      <Quiz
        question="Good afternoon"
        correctAnswers={["Tere päevast"]}
      />

      <Quiz
        question="Good evening"
        correctAnswers={["Tere õhtust", "Head õhtut"]}
      />

      <Quiz
        question="Good night"
        correctAnswers={["Head ööd"]}
      />

      <Quiz
        question="Good bye"
        correctAnswers={["Head aega", "Nägemist"]}
      />

      <Quiz
        question="Good day"
        correctAnswers={["Head päeva"]}
      />

      <Quiz
        question="See you tomorrow"
        correctAnswers={["Homseni"]}
      />

      <Quiz
        question="See you soon"
        correctAnswers={["Varsti näeme"]}
      />

    </main>
  );
}