export const fetchQuestions = async (amount = 10, category = '', difficulty = '') => {
  const url = `https://opentdb.com/api.php?amount=${amount}&category=${category}&difficulty=${difficulty}&type=multiple`;
  const res = await fetch(url);
  const data = await res.json();
  return data.results.map(q => ({
    question: q.question,
    correct_answer: q.correct_answer,
    answers: [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5)
  }));
};
