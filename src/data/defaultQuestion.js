const defaultQuestions = [

  {
    id: 1,
    type: "mcq",
    difficulty: "easy",

    question: "Which keyword is used to declare a constant in JavaScript?",

    options: [
      "var",
      "let",
      "const",
      "static"
    ],

    correctAnswer: "const"
  },

  {
    id: 2,
    type: "mcq",
    difficulty: "easy",

    question: "Which company developed Java?",

    options: [
      "Microsoft",
      "Oracle",
      "Sun Microsystems",
      "Google"
    ],

    correctAnswer: "Sun Microsystems"
  },

  {
    id: 3,
    type: "mcq",
    difficulty: "easy",

    question: "HTML stands for?",

    options: [
      "Hyper Text Markup Language",
      "High Transfer Machine Language",
      "Hyperlink Machine Language",
      "Home Tool Markup Language"
    ],

    correctAnswer: "Hyper Text Markup Language"
  },

  {
    id: 4,
    type: "mcq",
    difficulty: "medium",

    question: "Which hook is used for side effects in React?",

    options: [
      "useRef",
      "useState",
      "useEffect",
      "useMemo"
    ],

    correctAnswer: "useEffect"
  },

  {
    id: 5,
    type: "mcq",
    difficulty: "medium",

    question: "Which method converts JSON into JavaScript Object?",

    options: [
      "JSON.parse()",
      "JSON.stringify()",
      "parse.JSON()",
      "JSON.object()"
    ],

    correctAnswer: "JSON.parse()"
  },

  {
    id: 6,
    type: "mcq",
    difficulty: "medium",

    question: "React is mainly used for?",

    options: [
      "Database",
      "Frontend",
      "Backend",
      "Networking"
    ],

    correctAnswer: "Frontend"
  },

  {
    id: 7,
    type: "mcq",
    difficulty: "hard",

    question: "Which data structure uses LIFO?",

    options: [
      "Queue",
      "Stack",
      "Tree",
      "Graph"
    ],

    correctAnswer: "Stack"
  },

  {
    id: 8,
    type: "mcq",
    difficulty: "hard",

    question: "Time complexity of Binary Search?",

    options: [
      "O(n)",
      "O(log n)",
      "O(n²)",
      "O(1)"
    ],

    correctAnswer: "O(log n)"
  },

  {
    id: 9,
    type: "coding",
    difficulty: "coding",

    question: "Write a JavaScript function to add two numbers.",

    starterCode:
`function add(a,b){

}`
  },

  {
    id: 10,
    type: "coding",
    difficulty: "coding",

    question: "Write a function to reverse a string.",

    starterCode:
    
`function reverse(str){

}`
  }

];

export default defaultQuestions;