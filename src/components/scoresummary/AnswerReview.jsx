import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/solid";

export default function AnswerReview({ questions, answers }) {
  return (
    <div className="space-y-4">
      {questions.map((q, idx) => {
        const userAnswer = answers[idx];
        const isCorrect = userAnswer === q.correct_answer;

        return (
          <div
            key={idx}
            className="border rounded-lg p-4 bg-gray-50 space-y-2"
          >
            <p className="font-semibold" dangerouslySetInnerHTML={{ __html: `${idx + 1}. ${q.question}` }} />

            <p className={`flex items-center gap-2 ${
              userAnswer === null
                ? "text-gray-500"
                : isCorrect
                ? "text-green-600"
                : "text-red-600"
            }`}>
              {userAnswer === null
                ? "No Answer"
                : isCorrect
                ? <><CheckCircleIcon className="w-5 h-5" /> {userAnswer}</>
                : <><XCircleIcon className="w-5 h-5" /> {userAnswer}</>}
            </p>

            {!isCorrect && userAnswer !== null && (
              <p className="text-green-700">
                Correct Answer: <span dangerouslySetInnerHTML={{ __html: q.correct_answer }} />
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
