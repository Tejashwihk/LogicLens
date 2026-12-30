import {
  AcademyChapter,
  AcademyModule,
  Achievement,
  ConceptMastery,
  LabExercise,
  NotificationItem,
  ProgrammingLanguage,
  WeeklyChallenge,
  ALL_CONCEPTS,
} from '@/types';

export interface SampleProgram {
  id: string;
  language: ProgrammingLanguage;
  title: string;
  hint: string;
  code: string;
}

export const STARTER_CODE = `total = 0
i = 1
while i < 5:
    total += i
    i += 1
print(total)`;

export const SAMPLE_PROGRAMS: SampleProgram[] = [
  {
    id: 'sum_5',
    language: 'Python',
    title: 'Sum of numbers up to 5',
    hint: 'Loop stops at 4 instead of 5',
    code: `total = 0
i = 1
while i < 5:
    total += i
    i += 1
print(total)`,
  },
  {
    id: 'count_5',
    language: 'Python',
    title: 'Count to 5',
    hint: 'Boundary condition misses 5',
    code: `i = 1
while i < 5:
    print(i)
    i += 1`,
  },
  {
    id: 'scores',
    language: 'Python',
    title: 'Print every score',
    hint: 'Index goes past end of list',
    code: `scores = [72, 85, 91]
for i in range(len(scores) + 1):
    print(scores[i])`,
  },
  {
    id: 'double',
    language: 'Python',
    title: 'Double a number',
    hint: 'Computes value without returning it',
    code: `def double_num(n):
    result = n * 2

print(double_num(6))`,
  },
  {
    id: 'factorial',
    language: 'Python',
    title: 'Factorial',
    hint: 'Product accumulator starts at 0',
    code: `n = 5
fact = 0
for i in range(1, n + 1):
    fact *= i
print(fact)`,
  },
  {
    id: 'c_sum',
    language: 'C',
    title: 'C: sum of an array',
    hint: 'Accumulator sum is uninitialized',
    code: `#include <stdio.h>
int main() {
  int arr[4] = {2, 4, 6, 8};
  int sum;
  for (int i = 0; i < 4; i++) {
    sum += arr[i];
  }
  printf("%d\\n", sum);
  return 0;
}`,
  },
  {
    id: 'java_grade',
    language: 'Java',
    title: 'Java: grade check',
    hint: 'Exact boundary score 90 falls through',
    code: `class GradeCheck {
  public static void main(String[] args) {
    int score = 90;
    if (score > 90) {
      System.out.println("A");
    } else {
      System.out.println("B");
    }
  }
}`,
  },
];

function makeChapter(
  id: string,
  moduleNumber: number,
  moduleTitle: string,
  title: string,
  durationMin: number,
  conceptTag: string,
  concept: AcademyChapter['concept'],
  ideaParagraph?: string,
  expectedOutput = '12',
  exercisePrompt = 'What does print(3 * 4) display?',
  exerciseAnswer = '12'
): AcademyChapter {
  return {
    id,
    moduleNumber,
    moduleTitle,
    title,
    durationMin,
    conceptTag,
    concept,
    ideaParagraph:
      ideaParagraph ??
      `${title} builds a reliable mental model for how programs store state, evaluate decisions, and step predictably line by line.`,
    ideaBullets: [
      `Trace every value change by hand before trusting the output.`,
      `Separate what you meant the code to do from what the machine actually executed.`,
      `Check boundary inputs (0, 1, empty collections, and the exact upper limit).`,
    ],
    workedExamples: {
      Python: `# ${title} example
result = 3 * 4
print(result)`,
      C: `#include <stdio.h>
int main() {
  int result = 3 * 4;
  printf("%d\\n", result);
  return 0;
}`,
      Java: `class Main {
  public static void main(String[] args) {
    int result = 3 * 4;
    System.out.println(result);
  }
}`,
    },
    expectedOutput,
    exercisePrompt,
    exerciseAnswer,
    quizQuestions: [
      {
        id: `${id}_q1`,
        conceptTag,
        prompt: `When reasoning about ${title.toLowerCase()}, what should you verify first?`,
        options: [
          'How state changes on each step and at boundaries',
          'Whether the file name matches the variable name',
          'How many blank lines are inside the editor',
          'Always switching languages before testing',
        ],
        correctIndex: 0,
        explanation:
          'Accurate debugging begins by tracing state transitions and checking edge/boundary values.',
      },
      {
        id: `${id}_q2`,
        conceptTag,
        prompt: 'What is the output of evaluating 3 * 4 and printing the result?',
        options: ['7', '12', '34', 'None'],
        correctIndex: 1,
        explanation: '3 multiplied by 4 evaluates to 12.',
      },
    ],
  };
}

export const ACADEMY_MODULES: AcademyModule[] = [
  {
    moduleNumber: 1,
    title: 'Programming Fundamentals',
    description: 'Build clear mental models for values, expressions, and execution order.',
    chapters: [
      makeChapter(
        'm1c1',
        1,
        'Programming Fundamentals',
        'Introduction to Programming',
        8,
        'Loops',
        'Variables',
        'Programs execute one instruction at a time, transforming inputs into outputs using unambiguous rules. Good debuggers mentally simulate those exact steps instead of guessing.'
      ),
      makeChapter('m1c2', 1, 'Programming Fundamentals', 'Variables and Constants', 10, 'Variables', 'Variables'),
      makeChapter('m1c3', 1, 'Programming Fundamentals', 'Data Types', 10, 'Variables', 'Data Types'),
      makeChapter('m1c4', 1, 'Programming Fundamentals', 'Operators', 10, 'Arithmetic', 'Variables'),
      makeChapter('m1c5', 1, 'Programming Fundamentals', 'Input and Output', 10, 'Input/Output', 'Variables'),
    ],
  },
  {
    moduleNumber: 2,
    title: 'Conditional Logic',
    description: 'Master branching, boundary comparisons, and boolean reasoning.',
    chapters: [
      makeChapter('m2c1', 2, 'Conditional Logic', 'If Statements', 9, 'Conditionals', 'Conditionals'),
      makeChapter('m2c2', 2, 'Conditional Logic', 'If-Else', 10, 'Conditionals', 'Conditionals'),
      makeChapter('m2c3', 2, 'Conditional Logic', 'Nested Conditions', 12, 'Conditionals', 'Conditionals'),
      makeChapter('m2c4', 2, 'Conditional Logic', 'Switch Statements', 9, 'Conditionals', 'Conditionals'),
      makeChapter('m2c5', 2, 'Conditional Logic', 'Logical and Relational Operators', 11, 'Boolean logic', 'Conditionals'),
    ],
  },
  {
    moduleNumber: 3,
    title: 'Loops and Iterations',
    description: 'Eliminate off-by-one bugs, runaway loops, and accumulator mistakes.',
    chapters: [
      makeChapter('m3c1', 3, 'Loops and Iterations', 'For Loops', 12, 'Loops', 'Loops'),
      makeChapter('m3c2', 3, 'Loops and Iterations', 'While Loops', 12, 'Loops', 'Loops'),
      makeChapter('m3c3', 3, 'Loops and Iterations', 'Do-While Loops', 8, 'Loops', 'Loops'),
      makeChapter('m3c4', 3, 'Loops and Iterations', 'Nested Loops', 14, 'Nested Loops', 'Nested Loops'),
      makeChapter('m3c5', 3, 'Loops and Iterations', 'Break and Continue', 9, 'Control flow', 'Loops'),
      makeChapter('m3c6', 3, 'Loops and Iterations', 'Loop Termination', 10, 'Boundary check', 'Loops'),
    ],
  },
  {
    moduleNumber: 4,
    title: 'Functions',
    description: 'Reason about parameters, return paths, scope, and recursion.',
    chapters: [
      makeChapter('m4c1', 4, 'Functions', 'Function Declaration', 9, 'Functions', 'Functions'),
      makeChapter('m4c2', 4, 'Functions', 'Parameters and Arguments', 10, 'Functions', 'Functions'),
      makeChapter('m4c3', 4, 'Functions', 'Return Values', 10, 'Return flow', 'Functions'),
      makeChapter('m4c4', 4, 'Functions', 'Scope of Variables', 12, 'Scope', 'Functions'),
      makeChapter('m4c5', 4, 'Functions', 'Recursion', 15, 'Recursion', 'Recursion'),
    ],
  },
  {
    moduleNumber: 5,
    title: 'Arrays and Strings',
    description: 'Track zero-based indexing, traversal bounds, and character sequences.',
    chapters: [
      makeChapter('m5c1', 5, 'Arrays and Strings', 'One-Dimensional Arrays', 10, 'Arrays', 'Arrays'),
      makeChapter('m5c2', 5, 'Arrays and Strings', 'Two-Dimensional Arrays', 12, 'Arrays', 'Arrays'),
      makeChapter('m5c3', 5, 'Arrays and Strings', 'Array Traversal', 11, 'Indexing', 'Arrays'),
      makeChapter('m5c4', 5, 'Arrays and Strings', 'Searching', 12, 'Searching', 'Searching'),
      makeChapter('m5c5', 5, 'Arrays and Strings', 'String Manipulation', 11, 'Strings', 'Arrays'),
    ],
  },
  {
    moduleNumber: 6,
    title: 'Problem Solving',
    description: 'Combine patterns, math logic, searching, and sorting cleanly.',
    chapters: [
      makeChapter('m6c1', 6, 'Problem Solving', 'Pattern Programming', 14, 'Nested Loops', 'Nested Loops'),
      makeChapter('m6c2', 6, 'Problem Solving', 'Number Problems', 12, 'Loops', 'Loops'),
      makeChapter('m6c3', 6, 'Problem Solving', 'Logical Problems', 12, 'Reasoning', 'Conditionals'),
      makeChapter('m6c4', 6, 'Problem Solving', 'Searching Algorithms', 14, 'Searching', 'Searching'),
      makeChapter('m6c5', 6, 'Problem Solving', 'Sorting Algorithms', 15, 'Sorting', 'Sorting'),
    ],
  },
];

export const ALL_CHAPTERS: AcademyChapter[] = ACADEMY_MODULES.flatMap((m) => m.chapters);

export const WEEKLY_CHALLENGE: WeeklyChallenge = {
  id: 'week-53-logic-challenge',
  weekNumber: 53,
  title: 'Week 53 Logic Challenge',
  difficulty: 'Beginner',
  timeLimitMin: 25,
  dueDateLabel: 'Jan 4',
  questions: [
    {
      id: 'wc1',
      conceptTag: 'VARIABLES AND ASSIGNMENT',
      prompt: 'After executing the snippet below, what value does x hold?',
      code: `x = 7
x = x + 3`,
      options: ['7', '10', '3', 'Error'],
      correctIndex: 1,
      explanation: 'x starts at 7, then x + 3 (10) is assigned back into x.',
    },
    {
      id: 'wc2',
      conceptTag: 'LOOP BOUNDARY',
      prompt: 'How many times does the print statement run?',
      code: `i = 0
while i < 5:
    print(i)
    i += 1`,
      options: ['4 times', '5 times', '6 times', 'Infinite'],
      correctIndex: 1,
      explanation: 'i takes values 0, 1, 2, 3, and 4 — five iterations in total.',
    },
    {
      id: 'wc3',
      conceptTag: 'CONDITIONALS',
      prompt: 'What does this code print when score is 90?',
      code: `score = 90
if score > 90:
    print("A")
else:
    print("B")`,
      options: ['A', 'B', 'AB', 'Nothing'],
      correctIndex: 1,
      explanation: 'Because > is strict, 90 > 90 is False, so it falls into else and prints B.',
    },
    {
      id: 'wc4',
      conceptTag: 'ARRAYS AND INDEXING',
      prompt: 'What value is printed from the list below?',
      code: `nums = [10, 20, 30, 40]
print(nums[2])`,
      options: ['10', '20', '30', '40'],
      correctIndex: 2,
      explanation: 'Lists are zero-indexed: index 0 is 10, index 1 is 20, index 2 is 30.',
    },
    {
      id: 'wc5',
      conceptTag: 'ACCUMULATORS',
      prompt: 'Why does this factorial program print 0?',
      code: `fact = 0
for i in range(1, 5):
    fact *= i
print(fact)`,
      options: [
        'range(1, 5) is empty',
        'fact starts at 0 instead of 1',
        'Python lacks *= for integers',
        'print must be inside the loop',
      ],
      correctIndex: 1,
      explanation: 'Multiplying by 0 on every step keeps fact equal to 0 forever.',
    },
    {
      id: 'wc6',
      conceptTag: 'FUNCTIONS',
      prompt: 'What does print(add(3, 4)) output?',
      code: `def add(a, b):
    total = a + b

print(add(3, 4))`,
      options: ['7', '0', 'None', 'Error'],
      correctIndex: 2,
      explanation: 'Without a return statement, a Python function implicitly returns None.',
    },
    {
      id: 'wc7',
      conceptTag: 'NESTED LOOPS',
      prompt: 'What is the final value of count?',
      code: `count = 0
for i in range(3):
    for j in range(2):
        count += 1`,
      options: ['5', '6', '3', '9'],
      correctIndex: 1,
      explanation: 'The outer loop runs 3 times and the inner loop runs 2 times per pass: 3 × 2 = 6.',
    },
    {
      id: 'wc8',
      conceptTag: 'STATE TRACKING',
      prompt: 'After swapping with these lines, what are a and b?',
      code: `a = 5
b = 9
a = b
b = a`,
      options: ['a=9, b=5', 'a=9, b=9', 'a=5, b=5', 'a=5, b=9'],
      correctIndex: 1,
      explanation: 'Assigning a = b overwrites a before saving its original value, so both become 9.',
    },
    {
      id: 'wc9',
      conceptTag: 'LOOP STEP',
      prompt: 'What is the first and last number printed?',
      code: `for i in range(10, 1, -3):
    print(i)`,
      options: ['10 and 1', '10 and 4', '10 and 2', '9 and 3'],
      correctIndex: 1,
      explanation: 'It prints 10, 7, 4. The next value (1) is not strictly greater than stop (1).',
    },
    {
      id: 'wc10',
      conceptTag: 'BOOLEAN LOGIC',
      prompt: 'Which expression is True when x = 5?',
      code: `x = 5`,
      options: ['x > 5 and x < 10', 'x >= 5 and x < 10', 'x == 4 or x > 8', 'not (x == 5)'],
      correctIndex: 1,
      explanation: '5 >= 5 is True and 5 < 10 is True, so the compound expression evaluates to True.',
    },
  ],
};

export const LAB_EXERCISES: LabExercise[] = [
  // Predict Before You Run (4)
  {
    id: 'lab_p1',
    mode: 'predict',
    title: 'Sum of a range',
    conceptTag: 'Loops',
    language: 'Python',
    prompt: 'What does this print?',
    code: `total = 0
for i in range(1, 5):
    total += i
print(total)`,
    expectedOutput: '10',
    explanation: 'range(1, 5) yields 1, 2, 3, 4. Their sum is 1 + 2 + 3 + 4 = 10.',
  },
  {
    id: 'lab_p2',
    mode: 'predict',
    title: 'Counting down',
    conceptTag: 'While loop',
    language: 'Python',
    prompt: 'What does this print?',
    code: `n = 4
while n > 1:
    n -= 1
print(n)`,
    expectedOutput: '1',
    explanation: 'The loop decrements n from 4 → 3 → 2 → 1, then stops when n > 1 is False.',
  },
  {
    id: 'lab_p3',
    mode: 'predict',
    title: 'Reading one element',
    conceptTag: 'Arrays',
    language: 'Python',
    prompt: 'What does this print?',
    code: `items = [12, 24, 36, 48]
print(items[1])`,
    expectedOutput: '24',
    explanation: 'Indexing starts at 0, so index 1 refers to the second element: 24.',
  },
  {
    id: 'lab_p4',
    mode: 'predict',
    title: 'Nested loop count',
    conceptTag: 'Nested Loops',
    language: 'Python',
    prompt: 'What does this print?',
    code: `c = 0
for i in range(3):
    for j in range(4):
        c += 1
print(c)`,
    expectedOutput: '12',
    explanation: '3 outer iterations × 4 inner iterations = 12 increments.',
  },
  // Find the Hidden Mistake (3)
  {
    id: 'lab_f1',
    mode: 'find_mistake',
    title: 'Sum from 1 to 5',
    conceptTag: 'Boundary',
    language: 'Python',
    prompt: 'This should print 15, yet it prints 10. Where is the logical mistake?',
    code: `total = 0
i = 1
while i < 5:
    total += i
    i += 1
print(total)`,
    options: [
      'Line 1 should initialize total = 1',
      'Line 3 should use i <= 5 instead of i < 5',
      'Line 5 should decrement i -= 1',
      'Line 6 must be indented inside the loop',
    ],
    correctOptionIndex: 1,
    explanation: 'Using < 5 stops before adding 5. Changing line 3 to while i <= 5 yields 15.',
  },
  {
    id: 'lab_f2',
    mode: 'find_mistake',
    title: 'Print every score',
    conceptTag: 'Indexing',
    language: 'Python',
    prompt: 'Why does this loop crash with an IndexError?',
    code: `scores = [80, 90, 95]
for i in range(len(scores) + 1):
    print(scores[i])`,
    options: [
      'scores must be sorted first',
      'range(len(scores) + 1) reaches index 3 which does not exist',
      'print cannot display list values',
      'i should start at 1',
    ],
    correctOptionIndex: 1,
    explanation: 'With 3 elements, valid indices are 0, 1, 2. Adding + 1 tries to access index 3.',
  },
  {
    id: 'lab_f3',
    mode: 'find_mistake',
    title: 'Area plus one',
    conceptTag: 'Functions',
    language: 'Python',
    prompt: 'Why does calling area(4, 5) print None instead of 20?',
    code: `def area(w, h):
    result = w * h

print(area(4, 5))`,
    options: [
      'Parameters cannot be named w and h',
      'result is never returned from the function',
      'Multiplication requires floats',
      'print(area(4, 5)) runs before def',
    ],
    correctOptionIndex: 1,
    explanation: 'Functions without a return statement always yield None.',
  },
  // Change One Line (2)
  {
    id: 'lab_c1',
    mode: 'change_line',
    title: 'Sum of numbers up to 5',
    conceptTag: 'Boundary',
    language: 'Python',
    prompt: 'Change one line so the program outputs 15 instead of 10.',
    code: `total = 0
i = 1
while i < 5:
    total += i
    i += 1
print(total)`,
    targetLineNumber: 3,
    replacementOptions: [
      'Line 1: total = 1',
      'Line 2: i = 0',
      'Line 3: while i <= 5:',
      'Line 4: total += 5',
      'Line 5: i += 2',
      'Line 6: print(total + 5)',
    ],
    correctReplacementIndex: 2,
    explanation: 'Changing the loop guard on line 3 to `while i <= 5:` includes 5 in the sum naturally.',
  },
  {
    id: 'lab_c2',
    mode: 'change_line',
    title: 'Counting down by three',
    conceptTag: 'Loop step',
    language: 'Python',
    prompt: 'Change one line so it counts down by 3 each step (9, 6, 3).',
    code: `n = 9
while n > 0:
    print(n)
    n -= 1`,
    targetLineNumber: 4,
    replacementOptions: [
      'Line 1: n = 12',
      'Line 2: while n >= 0:',
      'Line 3: print(n - 3)',
      'Line 4: n -= 3',
      'Line 4: n += 3',
      'Line 1: n = 3',
    ],
    correctReplacementIndex: 3,
    explanation: 'Changing line 4 to `n -= 3` steps through 9, 6, and 3 cleanly.',
  },
];

export const INITIAL_CONCEPTS: ConceptMastery[] = ALL_CONCEPTS.map((concept) => ({
  concept,
  masteryPercent: 0,
  status: 'not_explored',
  attemptsCount: 0,
}));

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_inv',
    title: 'First Investigation',
    description: 'Run your very first code investigation.',
    points: 50,
    unlocked: false,
  },
  {
    id: 'logic_explorer',
    title: 'Logic Explorer',
    description: 'Complete at least 3 Learning Academy chapters.',
    points: 120,
    unlocked: false,
  },
  {
    id: 'loop_master',
    title: 'Loop Master',
    description: 'Investigate or practice a Loops concept.',
    points: 150,
    unlocked: false,
  },
  {
    id: 'debug_detective',
    title: 'Debugging Detective',
    description: 'Complete a Find the Hidden Mistake lab exercise.',
    points: 130,
    unlocked: false,
  },
  {
    id: 'consistency_champ',
    title: 'Consistency Champion',
    description: 'Submit a Weekly Logic Challenge.',
    points: 100,
    unlocked: false,
  },
  {
    id: 'misconception_breaker',
    title: 'Misconception Breaker',
    description: 'Complete 3 or more Logic Lab exercises.',
    points: 200,
    unlocked: false,
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_week53',
    title: 'Week 53 Logic Challenge is ready',
    description: '10 questions on the logic you have been learning. It takes about 25 minutes.',
    dateLabel: 'DEC 30',
    read: false,
    targetUrl: '/challenge/week-53-logic-challenge',
  },
];
