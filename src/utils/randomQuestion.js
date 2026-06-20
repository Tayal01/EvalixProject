const shuffle = (array) => {
  return [...array].sort(() => Math.random() - 0.5);
};

const randomQuestions = (questions) => {

  const easy = questions.filter(
    q => q.difficulty === "easy"
  );

  const medium = questions.filter(
    q => q.difficulty === "medium"
  );

  const hard = questions.filter(
    q => q.difficulty === "hard"
  );

  const coding = questions.filter(
    q => q.type === "coding"
  );

  return [

    ...shuffle(easy).slice(0,3),

    ...shuffle(medium).slice(0,3),

    ...shuffle(hard).slice(0,2),

    ...shuffle(coding).slice(0,2)

  ];
};

export default randomQuestions;