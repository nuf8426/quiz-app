import React, { useState } from "react";
import QuizStart from "./components/QuizStart/QuizStart";
import QuestionCard from "./components/QuestionCard/QuestionCard";
import ScoreSummary from "./components/ScoreSummary/ScoreSummary";
import useFetchQuestions from "./hooks/useFetchQuestions";

export default function App() {
  const [quizSettings, setQuizSettings] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [scoreHistory, setScoreHistory] = useState(() => {
    const saved = localStorage.getItem("scoreHistory");
    return saved ? JSON.parse(saved) : [];
  });

  const { questions, loading, error } = useFetchQuestions(
    quizSettings?.numQuestions,
    quizSettings?.category,
    quizSettings?.difficulty
  );

  const handleStart = (numQuestions, category, difficulty) => {
    setQuizSettings({ numQuestions, category, difficulty });
  };

  const handleFinish = (userAnswers) => {
    // userAnswers is an array of selected answers (strings or null)
    // Build a summary array with correctness and details for ScoreSummary
    const summary = questions.map((q, idx) => {
      const selected = userAnswers[idx];
      const isCorrect = selected === q.correct_answer;
      return {
        question: q.question,
        correct: q.correct_answer,
        selected,
        isCorrect,
        number: idx + 1,
      };
    });
    setAnswers(summary);

    // Save score to history
    const score = summary.filter((a) => a.isCorrect).length;
    const newEntry = {
      date: new Date().toLocaleString(),
      score,
      total: questions.length,
      category: quizSettings?.category,
      difficulty: quizSettings?.difficulty,
    };
    const updatedHistory = [newEntry, ...scoreHistory].slice(0, 10); // keep last 10
    setScoreHistory(updatedHistory);
    localStorage.setItem("scoreHistory", JSON.stringify(updatedHistory));
  };

  const handleRetake = () => {
    setQuizSettings(null);
    setAnswers([]);
  };

  if (!quizSettings)
    return <QuizStart onStart={handleStart} scoreHistory={scoreHistory} />;
  if (loading)
    return <div className="text-center mt-10">Loading questions...</div>;
  if (error)
    return <div className="text-center mt-10 text-red-600">{error}</div>;

  if (answers.length === questions.length && questions.length > 0)
    return (
      <ScoreSummary
        answers={answers}
        totalQuestions={questions.length}
        score={answers.filter((a) => a.isCorrect).length}
        retakeQuiz={handleRetake}
      />
    );

  return <QuestionCard questions={questions} onFinish={handleFinish} />;
}
