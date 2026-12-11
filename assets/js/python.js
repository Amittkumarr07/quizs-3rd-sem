/* Python Programming (T2418305): question data and settings. Quiz logic is in assets/quiz-engine.js */
// =========================================================================
// 1. COMPLETE PAST PAPER QUESTION BANK (30 MCQs: 2024 Odd, 2025 Reg, 2025 Supp)
// =========================================================================
const PAST_PAPER_QUESTIONS = [
  // --- 2024 ODD (10 Questions) ---
  {
    id: '2024-a',
    paper: '2024 Odd',
    qNo: 'Q.1 (a)',
    unit: 'Unit 1',
    type: 'Direct MCQ',
    co: 'CO1',
    bl: 'BL1',
    question: 'Which of the following is a mutable data type in Python?',
    options: ['String', 'Tuple', 'List', 'Integer'],
    correctIndex: 2,
    explanation: 'Lists in Python are mutable, meaning their elements can be modified, added, or removed after creation. Strings, tuples, and integers are immutable.'
  },
  {
    id: '2024-b',
    paper: '2024 Odd',
    qNo: 'Q.1 (b)',
    unit: 'Unit 1',
    type: 'True / False',
    co: 'CO1',
    bl: 'BL1',
    question: 'True/False: Python supports both single-line and multi-line comments.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'True. Single-line comments use # while multi-line comments/docstrings are written using triple quotes ("""...""" or \'\'\'...\'\'\').'
  },
  {
    id: '2024-c',
    paper: '2024 Odd',
    qNo: 'Q.1 (c)',
    unit: 'Unit 3',
    type: 'Match the Following',
    co: 'CO1',
    bl: 'BL1',
    question: 'Match the following Python Terms with their Descriptions:',
    matchTable: {
      leftTitle: 'Python Term',
      rightTitle: 'Description',
      left: ['(a) List', '(b) Tuple', '(c) String', '(d) Set'],
      right: [
        '(i) Immutable sequence of items',
        '(ii) Mutable sequence of items',
        '(iii) Sequence of characters',
        '(iv) Collection of unique items'
      ]
    },
    options: [
      '(a)-(ii), (b)-(i), (c)-(iii), (d)-(iv)',
      '(a)-(i), (b)-(ii), (c)-(iii), (d)-(iv)',
      '(a)-(ii), (b)-(iii), (c)-(i), (d)-(iv)',
      '(a)-(iv), (b)-(i), (c)-(iii), (d)-(ii)'
    ],
    correctIndex: 0,
    explanation: 'List is a mutable sequence (ii), Tuple is an immutable sequence (i), String is a sequence of characters (iii), and Set is a collection of unique items (iv).'
  },
  {
    id: '2024-d',
    paper: '2024 Odd',
    qNo: 'Q.1 (d)',
    unit: 'Unit 4',
    type: 'Direct MCQ',
    co: 'CO4',
    bl: 'BL1',
    question: 'What is the default return value of a function in Python if no return statement is used?',
    options: ['None', '0', 'False', 'Empty string'],
    correctIndex: 0,
    explanation: 'In Python, a function without an explicit return statement (or with a bare return) implicitly returns None.'
  },
  {
    id: '2024-e',
    paper: '2024 Odd',
    qNo: 'Q.1 (e)',
    unit: 'Unit 4',
    type: 'Fill in the Blank',
    co: 'CO4',
    bl: 'BL1',
    question: 'Which of the following keywords is used to define a function in Python?',
    options: ['def', 'func', 'function', 'create'],
    correctIndex: 0,
    explanation: 'The "def" keyword followed by the function name and parentheses () is used to define a function in Python.'
  },
  {
    id: '2024-f',
    paper: '2024 Odd',
    qNo: 'Q.1 (f)',
    unit: 'Unit 4',
    type: 'Fill in the Blank',
    co: 'CO4',
    bl: 'BL1',
    question: 'In Python, the ________ keyword is used to import modules.',
    options: ['import', 'include', 'using', 'from'],
    correctIndex: 0,
    explanation: 'The "import" keyword loads external or standard library modules into the current namespace (e.g., import math).'
  },
  {
    id: '2024-g',
    paper: '2024 Odd',
    qNo: 'Q.1 (g)',
    unit: 'Unit 2',
    type: 'True / False',
    co: 'CO2',
    bl: 'BL2',
    question: 'True/False: A for loop in Python can iterate through a string, list, or tuple.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'True. Strings, lists, and tuples are all iterable sequence types in Python, so a for loop can traverse each element directly.'
  },
  {
    id: '2024-h',
    paper: '2024 Odd',
    qNo: 'Q.1 (h)',
    unit: 'Unit 2',
    type: 'Odd One Out',
    co: 'CO2',
    bl: 'BL2',
    question: 'Odd One Out: Which one is different from the rest?',
    options: ['if', 'while', 'for', 'print'],
    correctIndex: 3,
    explanation: 'if, while, and for are control flow keywords used for branching and iteration, whereas print is a built-in output function.'
  },
  {
    id: '2024-i',
    paper: '2024 Odd',
    qNo: 'Q.1 (i)',
    unit: 'Unit 3',
    type: 'Match the Following',
    co: 'CO3',
    bl: 'BL1',
    question: 'Match the following Python data types with their properties:',
    matchTable: {
      leftTitle: 'Data Types',
      rightTitle: 'Properties',
      left: ['(a) List', '(b) Set', '(c) Tuple', '(d) Dictionary'],
      right: [
        '(i) Immutable collection of elements',
        '(ii) Unordered collection of unique elements',
        '(iii) Ordered and mutable collection',
        '(iv) Collection of key-value pairs'
      ]
    },
    options: [
      '(a)-(iii), (b)-(ii), (c)-(i), (d)-(iv)',
      '(a)-(i), (b)-(ii), (c)-(iii), (d)-(iv)',
      '(a)-(iii), (b)-(iv), (c)-(i), (d)-(ii)',
      '(a)-(ii), (b)-(iii), (c)-(i), (d)-(iv)'
    ],
    correctIndex: 0,
    explanation: 'List is ordered and mutable (iii), Set is unordered with unique elements (ii), Tuple is immutable (i), and Dictionary stores key-value pairs (iv).'
  },
  {
    id: '2024-j',
    paper: '2024 Odd',
    qNo: 'Q.1 (j)',
    unit: 'Unit 1',
    type: 'Match the Following',
    co: 'CO1',
    bl: 'BL1',
    question: 'Match the following Python operators with their types:',
    matchTable: {
      leftTitle: 'Operator',
      rightTitle: 'Type',
      left: ['(a) +', '(b) ==', '(c) and', '(d) >'],
      right: [
        '(i) Logical Operator',
        '(ii) Comparison Operator',
        '(iii) Relational Operator',
        '(iv) Arithmetic Operator'
      ]
    },
    options: [
      '(a)-(iv), (b)-(ii), (c)-(i), (d)-(iii)',
      '(a)-(i), (b)-(ii), (c)-(iii), (d)-(iv)',
      '(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)',
      '(a)-(ii), (b)-(iv), (c)-(i), (d)-(iii)'
    ],
    correctIndex: 0,
    explanation: '+ is an Arithmetic operator (iv), == is a Comparison/Equality operator (ii), and is a Logical operator (i), and > is a Relational operator (iii).'
  },

  // --- 2025 ODD REGULAR (10 Questions) ---
  {
    id: '2025r-a',
    paper: '2025 Odd Regular',
    qNo: 'Q.1 (a)',
    unit: 'Unit 5',
    type: 'Direct MCQ',
    co: 'CO5',
    bl: 'BL1',
    question: 'Choose the file extension used by NumPy binary files.',
    options: ['.npy', '.txt', '.csv', '.dat'],
    correctIndex: 0,
    explanation: 'NumPy saves single arrays in standard binary format using the .npy extension (and multiple arrays in .npz).'
  },
  {
    id: '2025r-b',
    paper: '2025 Odd Regular',
    qNo: 'Q.1 (b)',
    unit: 'Unit 5',
    type: 'Direct MCQ',
    co: 'CO5',
    bl: 'BL2',
    question: 'Choose from the following which is NOT a NumPy broadcasting rule.',
    options: [
      'Dimensions are compared element-wise',
      'Missing dimensions are treated as 1',
      'Shapes must be identical',
      'Compatible dimensions can be stretched'
    ],
    correctIndex: 2,
    explanation: 'Broadcasting specifically allows arithmetic operations on arrays of DIFFERENT shapes as long as trailing dimensions are equal or one of them is 1.'
  },
  {
    id: '2025r-c',
    paper: '2025 Odd Regular',
    qNo: 'Q.1 (c)',
    unit: 'Unit 1',
    type: 'Fill in the Blank',
    co: 'CO1',
    bl: 'BL1',
    question: 'A variable in Python is an ________ which refers to a memory location, while ________ refers to the actual value stored in that location.',
    options: [
      'Lvalue, Rvalue',
      'Rvalue, Lvalue',
      'Token, Operator',
      'Operator, Token'
    ],
    correctIndex: 0,
    explanation: 'Lvalue (left value) represents an identifiable memory location/variable name, while Rvalue (right value) represents the data value stored at that address.'
  },
  {
    id: '2025r-d',
    paper: '2025 Odd Regular',
    qNo: 'Q.1 (d)',
    unit: 'Unit 4',
    type: 'Assertion & Reason',
    co: 'CO4',
    bl: 'BL2',
    question: 'Assertion (A): Built-in functions like len(), print() and type() are available by default in Python.\nReason (R): These functions are part of the Python built-ins and do not require explicit import.\n\nIdentify the correct option:',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is not the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true'
    ],
    correctIndex: 0,
    explanation: 'Both A and R are true because the builtins module is automatically loaded into every Python session without needing an import statement.'
  },
  {
    id: '2025r-e',
    paper: '2025 Odd Regular',
    qNo: 'Q.1 (e)',
    unit: 'Unit 1',
    type: 'Fill in the Blank',
    co: 'CO1',
    bl: 'BL1',
    question: 'In Python, the ________ defines the valid characters used in a program, and ________ are the smallest building blocks of the program.',
    options: [
      'Character Set, Tokens',
      'Tokens, Character Set',
      'Variables, Operators',
      'Operators, Variables'
    ],
    correctIndex: 0,
    explanation: 'The Python Character Set specifies all valid letters, digits, and symbols, while Tokens (keywords, identifiers, literals, operators) are the smallest lexical units.'
  },
  {
    id: '2025r-f',
    paper: '2025 Odd Regular',
    qNo: 'Q.1 (f)',
    unit: 'Unit 2',
    type: 'Code Output',
    co: 'CO2',
    bl: 'BL3',
    question: 'What is the output of the code below among four given options?',
    code: 'i = 1\nwhile i < 4:\n    print(i, end=" ")\n    i += 1',
    options: ['1 2 3 4', '1 2 3', '1 2', 'Infinite loop'],
    correctIndex: 1,
    explanation: 'The loop runs for i = 1, 2, and 3. When i increments to 4, the condition (i < 4) becomes False and the loop terminates, printing "1 2 3".'
  },
  {
    id: '2025r-g',
    paper: '2025 Odd Regular',
    qNo: 'Q.1 (g)',
    unit: 'Unit 4',
    type: 'Direct MCQ',
    co: 'CO3',
    bl: 'BL1',
    question: 'A collection of modules in Python is called:',
    options: ['Script', 'Function', 'Package', 'Class'],
    correctIndex: 2,
    explanation: 'A Package is a directory containing multiple Python modules (and an __init__.py file) organized hierarchically.'
  },
  {
    id: '2025r-h',
    paper: '2025 Odd Regular',
    qNo: 'Q.1 (h)',
    unit: 'Unit 2',
    type: 'Code Output',
    co: 'CO2',
    bl: 'BL3',
    question: 'What is the output of the code below among four given options?',
    code: 'for char in "PYTHON":\n    if char == "T":\n        break\n    print(char, end="")',
    options: ['PYTHON', 'PY', 'PYHON', 'PYTH'],
    correctIndex: 1,
    explanation: 'The loop prints "P" and "Y". On the third iteration, char is "T", which triggers break and exits the loop immediately, producing "PY".'
  },
  {
    id: '2025r-i',
    paper: '2025 Odd Regular',
    qNo: 'Q.1 (i)',
    unit: 'Unit 6',
    type: 'Match the Following',
    co: 'CO6',
    bl: 'BL3',
    question: 'Match the items in Column A with their corresponding descriptions in Column B related to Exception Handling in Python:',
    matchTable: {
      leftTitle: 'Column A',
      rightTitle: 'Column B',
      left: ['1. try block', '2. except block', '3. else block', '4. finally block'],
      right: [
        'A. Executes if no exception occurs',
        'B. Code that may raise error',
        'C. Executes always (cleanup code)',
        'D. Code that handles error'
      ]
    },
    options: [
      '1-B, 2-D, 3-A, 4-C',
      '1-D, 2-B, 3-A, 4-C',
      '1-B, 2-A, 3-D, 4-C',
      '1-C, 2-D, 3-A, 4-B'
    ],
    correctIndex: 0,
    explanation: 'try wraps risky code (B), except catches and handles exceptions (D), else runs only if try succeeds without errors (A), and finally always runs for cleanup (C).'
  },
  {
    id: '2025r-j',
    paper: '2025 Odd Regular',
    qNo: 'Q.1 (j)',
    unit: 'Unit 3',
    type: 'True / False',
    co: 'CO3',
    bl: 'BL2',
    question: 'True/False: The + operator, when used with two lists, performs element-wise addition of their contents.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'False. On Python lists, + performs concatenation (e.g., [1, 2] + [3, 4] -> [1, 2, 3, 4]). Element-wise addition requires NumPy arrays.'
  },

  // --- 2025 ODD SUPP/COMP (10 Questions) ---
  {
    id: '2025s-a',
    paper: '2025 Odd Supp/Comp',
    qNo: 'Q.1 (a)',
    unit: 'Unit 4',
    type: 'Fill in the Blank',
    co: 'CO1',
    bl: 'BL1',
    question: 'Regular expressions is supported by ________ Python library.',
    options: ['re', 'regex', 'pyregex', 'none of above'],
    correctIndex: 0,
    explanation: 'Python provides built-in support for regular expressions via the standard library module named "re".'
  },
  {
    id: '2025s-b',
    paper: '2025 Odd Supp/Comp',
    qNo: 'Q.1 (b)',
    unit: 'Unit 1',
    type: 'Fill in the Blank',
    co: 'CO1',
    bl: 'BL1',
    question: 'The extension of a Python source file is ________.',
    options: ['.python', '.py', '.pyt', '.p'],
    correctIndex: 1,
    explanation: 'Standard Python script files use the .py file extension.'
  },
  {
    id: '2025s-c',
    paper: '2025 Odd Supp/Comp',
    qNo: 'Q.1 (c)',
    unit: 'Unit 4',
    type: 'Fill in the Blank',
    co: 'CO1',
    bl: 'BL1',
    question: 'Function in Python is defined by ________.',
    options: ['fun', 'def', 'function', 'deffun'],
    correctIndex: 1,
    explanation: 'Python functions are declared using the "def" keyword.'
  },
  {
    id: '2025s-d',
    paper: '2025 Odd Supp/Comp',
    qNo: 'Q.1 (d)',
    unit: 'Unit 2',
    type: 'Fill in the Blank',
    co: 'CO1',
    bl: 'BL1',
    question: 'The break statement is used to ________ a loop.',
    options: ['exit', 'continue', 'skip', 'restart'],
    correctIndex: 0,
    explanation: 'The break statement immediately terminates (exits) the innermost enclosing for or while loop.'
  },
  {
    id: '2025s-e',
    paper: '2025 Odd Supp/Comp',
    qNo: 'Q.1 (e)',
    unit: 'Unit 2',
    type: 'Direct MCQ',
    co: 'CO1',
    bl: 'BL1',
    question: 'Choose the correct statement about the range() function:',
    options: [
      'To generate a sequence of numbers',
      'To perform mathematical calculations',
      'To handle user input',
      'To sort a list in place'
    ],
    correctIndex: 0,
    explanation: 'range(start, stop, step) generates an immutable sequence of integers commonly used for controlling for loops.'
  },
  {
    id: '2025s-f',
    paper: '2025 Odd Supp/Comp',
    qNo: 'Q.1 (f)',
    unit: 'Unit 3',
    type: 'Direct MCQ',
    co: 'CO1',
    bl: 'BL1',
    question: 'The operation performed by string_1 + string_2 is:',
    options: ['Slicing', 'Repetition', 'Concatenation', 'Membership'],
    correctIndex: 2,
    explanation: 'Using the + operator between two strings joins them end-to-end, which is called string concatenation.'
  },
  {
    id: '2025s-g',
    paper: '2025 Odd Supp/Comp',
    qNo: 'Q.1 (g)',
    unit: 'Unit 1',
    type: 'Odd One Out',
    co: 'CO1',
    bl: 'BL1',
    question: 'Identify the odd one out:',
    options: ['Polymorphism', 'Overriding', 'Class', 'Abstraction'],
    correctIndex: 2,
    explanation: 'Polymorphism, Overriding, and Abstraction are Object-Oriented concepts/principles, whereas Class is the blueprint/syntactic construct used to define objects.'
  },
  {
    id: '2025s-h',
    paper: '2025 Odd Supp/Comp',
    qNo: 'Q.1 (h)',
    unit: 'Unit 1',
    type: 'Code Output',
    co: 'CO2',
    bl: 'BL2',
    question: 'The expression (5 + 4 % 7) gives ________.',
    options: ['6', '7', '9', '2'],
    correctIndex: 2,
    explanation: 'By operator precedence, modulus (%) is evaluated before addition (+). Since 4 % 7 = 4, the expression becomes 5 + 4 = 9.'
  },
  {
    id: '2025s-i',
    paper: '2025 Odd Supp/Comp',
    qNo: 'Q.1 (i)',
    unit: 'Unit 1',
    type: 'Fill in the Blank',
    co: 'CO1',
    bl: 'BL1',
    question: 'A single line comment in Python is given by ________.',
    options: ['@', '#', '%', 'none of these'],
    correctIndex: 1,
    explanation: 'The hash symbol (#) starts a single-line comment; everything after # on that line is ignored by the Python interpreter.'
  },
  {
    id: '2025s-j',
    paper: '2025 Odd Supp/Comp',
    qNo: 'Q.1 (j)',
    unit: 'Unit 3',
    type: 'True / False',
    co: 'CO1',
    bl: 'BL1',
    question: 'True/False: The keys in a Python dictionary must be unique.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'True. Dictionary keys must be unique and immutable (hashable). Assigning a duplicate key overwrites the previous value.'
  }
];

// =========================================================================
// 2. EXAM-PATTERN SAMPLE QUESTION BANK (20 New Blueprint MCQs: Units 1–6)
// =========================================================================
const SAMPLE_PATTERN_QUESTIONS = [
  // --- UNIT 1 (4 Questions) ---
  {
    id: 'samp-1',
    paper: 'Sample Blueprint',
    qNo: 'Sample 01',
    unit: 'Unit 1',
    type: 'Code Output',
    co: 'CO1',
    bl: 'BL3',
    question: 'What is the output of the following floor division and exponentiation expression?',
    code: 'print(17 // 3 + 2 ** 3)',
    options: ['11', '13', '13.66', '11.66'],
    correctIndex: 1,
    explanation: 'Exponentiation (2 ** 3 = 8) has higher precedence than floor division (17 // 3 = 5). Adding them gives 5 + 8 = 13.'
  },
  {
    id: 'samp-2',
    paper: 'Sample Blueprint',
    qNo: 'Sample 02',
    unit: 'Unit 1',
    type: 'Direct MCQ',
    co: 'CO1',
    bl: 'BL2',
    question: 'Which of the following is an INVALID variable identifier in Python?',
    options: ['_student_roll', 'marks2025', '2nd_sem', 'totalMarks'],
    correctIndex: 2,
    explanation: 'Python identifiers cannot start with a digit (0-9). Therefore, "2nd_sem" raises a SyntaxError.'
  },
  {
    id: 'samp-3',
    paper: 'Sample Blueprint',
    qNo: 'Sample 03',
    unit: 'Unit 1',
    type: 'Assertion & Reason',
    co: 'CO1',
    bl: 'BL2',
    question: 'Assertion (A): In Python, x = 10 followed by x = "SBTE" is completely valid.\nReason (R): Python is a dynamically typed language where variable types are determined at runtime.\n\nChoose the correct option:',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is not the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true'
    ],
    correctIndex: 0,
    explanation: 'Variables in Python are references to objects, and dynamic typing allows reassigning a variable name to an object of a different data type.'
  },
  {
    id: 'samp-4',
    paper: 'Sample Blueprint',
    qNo: 'Sample 04',
    unit: 'Unit 1',
    type: 'Fill in the Blank',
    co: 'CO1',
    bl: 'BL1',
    question: 'The ________ operator checks whether two variables point to the exact same object in memory.',
    options: ['==', 'in', 'is', '='],
    correctIndex: 2,
    explanation: 'The identity operator "is" compares memory addresses (id()), whereas "==" compares values.'
  },

  // --- UNIT 2 (3 Questions) ---
  {
    id: 'samp-5',
    paper: 'Sample Blueprint',
    qNo: 'Sample 05',
    unit: 'Unit 2',
    type: 'Code Output',
    co: 'CO2',
    bl: 'BL3',
    question: 'What will be printed by the following loop?',
    code: 'total = 0\nfor k in range(1, 6, 2):\n    total += k\nprint(total)',
    options: ['6', '9', '15', '8'],
    correctIndex: 1,
    explanation: 'range(1, 6, 2) yields 1, 3, and 5. Their sum is 1 + 3 + 5 = 9.'
  },
  {
    id: 'samp-6',
    paper: 'Sample Blueprint',
    qNo: 'Sample 06',
    unit: 'Unit 2',
    type: 'True / False',
    co: 'CO2',
    bl: 'BL2',
    question: 'True/False: The continue statement terminates the entire loop immediately.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'False. The continue statement skips only the remaining statements in the CURRENT iteration and jumps to the next iteration of the loop.'
  },
  {
    id: 'samp-7',
    paper: 'Sample Blueprint',
    qNo: 'Sample 07',
    unit: 'Unit 2',
    type: 'Direct MCQ',
    co: 'CO2',
    bl: 'BL1',
    question: 'Which statement acts as a null placeholder in Python when a block is syntactically required?',
    options: ['break', 'continue', 'pass', 'skip'],
    correctIndex: 2,
    explanation: 'The "pass" statement is a null operation used as a placeholder inside empty functions, loops, or conditional blocks.'
  },

  // --- UNIT 3 (4 Questions) ---
  {
    id: 'samp-8',
    paper: 'Sample Blueprint',
    qNo: 'Sample 08',
    unit: 'Unit 3',
    type: 'Code Output',
    co: 'CO3',
    bl: 'BL3',
    question: 'What is the output of the following string slicing snippet?',
    code: 's = "DIPLOMA"\nprint(s[1:5])',
    options: ['DIPL', 'IPLO', 'IPLOM', 'PLOM'],
    correctIndex: 1,
    explanation: 'In s = "DIPLOMA", index 1 is "I", 2 is "P", 3 is "L", 4 is "O". Slicing s[1:5] stops before index 5, returning "IPLO".'
  },
  {
    id: 'samp-9',
    paper: 'Sample Blueprint',
    qNo: 'Sample 09',
    unit: 'Unit 3',
    type: 'Match the Following',
    co: 'CO3',
    bl: 'BL2',
    question: 'Match the Python List methods with their exact behavior:',
    matchTable: {
      leftTitle: 'List Method',
      rightTitle: 'Behavior',
      left: ['(a) append(x)', '(b) extend(iter)', '(c) insert(i, x)', '(d) pop()'],
      right: [
        '(i) Inserts element x at index i',
        '(ii) Removes and returns the last item',
        '(iii) Adds single element x to the end',
        '(iv) Appends all elements from an iterable'
      ]
    },
    options: [
      '(a)-(iii), (b)-(iv), (c)-(i), (d)-(ii)',
      '(a)-(iv), (b)-(iii), (c)-(i), (d)-(ii)',
      '(a)-(iii), (b)-(i), (c)-(iv), (d)-(ii)',
      '(a)-(ii), (b)-(iv), (c)-(i), (d)-(iii)'
    ],
    correctIndex: 0,
    explanation: 'append(x) adds one item at the end (iii), extend(iter) unpacks and adds multiple items (iv), insert(i, x) adds at index i (i), and pop() removes/returns the last item (ii).'
  },
  {
    id: 'samp-10',
    paper: 'Sample Blueprint',
    qNo: 'Sample 10',
    unit: 'Unit 3',
    type: 'Code Output',
    co: 'CO3',
    bl: 'BL3',
    question: 'What is the output of the following tuple creation code?',
    code: 't = (5)\nprint(type(t))',
    options: ["<class 'tuple'>", "<class 'int'>", "<class 'list'>", "<class 'set'>"],
    correctIndex: 1,
    explanation: 'A single value in parentheses without a trailing comma (5) is evaluated as an integer. A single-element tuple requires a trailing comma: (5,).'
  },
  {
    id: 'samp-11',
    paper: 'Sample Blueprint',
    qNo: 'Sample 11',
    unit: 'Unit 3',
    type: 'Direct MCQ',
    co: 'CO3',
    bl: 'BL2',
    question: 'Which expression creates an empty set in Python?',
    options: ['{}', 'set()', '[]', '()'],
    correctIndex: 1,
    explanation: 'Empty curly braces {} create an empty dictionary. To create an empty set, you must call set().'
  },

  // --- UNIT 4 (3 Questions) ---
  {
    id: 'samp-12',
    paper: 'Sample Blueprint',
    qNo: 'Sample 12',
    unit: 'Unit 4',
    type: 'Code Output',
    co: 'CO4',
    bl: 'BL3',
    question: 'What is the output of the following Lambda expression?',
    code: 'sq = lambda x, y=2: x ** y\nprint(sq(4))',
    options: ['8', '16', '6', 'TypeError'],
    correctIndex: 1,
    explanation: 'The lambda function takes x=4 and uses the default value y=2, computing 4 ** 2 = 16.'
  },
  {
    id: 'samp-13',
    paper: 'Sample Blueprint',
    qNo: 'Sample 13',
    unit: 'Unit 4',
    type: 'Direct MCQ',
    co: 'CO4',
    bl: 'BL1',
    question: 'Which command-line tool is the standard package manager used to install packages from PyPI?',
    options: ['npm', 'pip', 'pyc', 'idle'],
    correctIndex: 1,
    explanation: 'pip (Pip Installs Packages) is Python\'s standard package installer for downloading libraries from the Python Package Index (PyPI).'
  },
  {
    id: 'samp-14',
    paper: 'Sample Blueprint',
    qNo: 'Sample 14',
    unit: 'Unit 4',
    type: 'Odd One Out',
    co: 'CO4',
    bl: 'BL2',
    question: 'Odd One Out: Which of the following is NOT a built-in Python module?',
    options: ['math', 'random', 're', 'numpy'],
    correctIndex: 3,
    explanation: 'math, random, and re come bundled in Python\'s Standard Library, whereas numpy is a third-party external library installed via pip.'
  },

  // --- UNIT 5 (4 Questions) ---
  {
    id: 'samp-15',
    paper: 'Sample Blueprint',
    qNo: 'Sample 15',
    unit: 'Unit 5',
    type: 'Code Output',
    co: 'CO5',
    bl: 'BL3',
    question: 'What is the output of arr.shape for the following 2D NumPy array?',
    code: 'import numpy as np\narr = np.zeros((3, 4))\nprint(arr.shape)',
    options: ['(4, 3)', '(3, 4)', '12', '2'],
    correctIndex: 1,
    explanation: 'np.zeros((3, 4)) creates a 2D array with 3 rows and 4 columns, so arr.shape returns the tuple (3, 4).'
  },
  {
    id: 'samp-16',
    paper: 'Sample Blueprint',
    qNo: 'Sample 16',
    unit: 'Unit 5',
    type: 'Direct MCQ',
    co: 'CO5',
    bl: 'BL1',
    question: 'Which NumPy attribute returns the number of dimensions (axes) of an ndarray?',
    options: ['arr.shape', 'arr.size', 'arr.ndim', 'arr.dtype'],
    correctIndex: 2,
    explanation: 'arr.ndim returns the integer number of axes/dimensions (e.g., 1 for 1D, 2 for 2D), while size returns total elements.'
  },
  {
    id: 'samp-17',
    paper: 'Sample Blueprint',
    qNo: 'Sample 17',
    unit: 'Unit 5',
    type: 'Direct MCQ',
    co: 'CO5',
    bl: 'BL2',
    question: 'In Python 3.5+, which operator performs matrix multiplication between two 2D NumPy arrays A and B?',
    options: ['A * B', 'A @ B', 'A + B', 'A // B'],
    correctIndex: 1,
    explanation: 'A * B performs element-wise multiplication, whereas A @ B (or np.dot(A, B)) performs true matrix multiplication.'
  },
  {
    id: 'samp-18',
    paper: 'Sample Blueprint',
    qNo: 'Sample 18',
    unit: 'Unit 5',
    type: 'True / False',
    co: 'CO5',
    bl: 'BL2',
    question: 'True/False: NumPy arrays store elements of homogeneous (same) data type in contiguous memory blocks.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'True. Homogeneous typing and contiguous memory storage make NumPy arrays vastly faster and more memory-efficient than Python lists.'
  },

  // --- UNIT 6 (2 Questions) ---
  {
    id: 'samp-19',
    paper: 'Sample Blueprint',
    qNo: 'Sample 19',
    unit: 'Unit 6',
    type: 'Direct MCQ',
    co: 'CO6',
    bl: 'BL1',
    question: 'Which file access mode opens a file for writing in binary format and truncates it if it already exists?',
    options: ['"rb"', '"wb"', '"ab"', '"w+"'],
    correctIndex: 1,
    explanation: '"wb" opens a file in write-binary mode, creating a new file or overwriting an existing file.'
  },
  {
    id: 'samp-20',
    paper: 'Sample Blueprint',
    qNo: 'Sample 20',
    unit: 'Unit 6',
    type: 'Direct MCQ',
    co: 'CO6',
    bl: 'BL2',
    question: 'Which built-in exception is raised when attempting to access a dictionary key that does not exist?',
    options: ['IndexError', 'ValueError', 'KeyError', 'NameError'],
    correctIndex: 2,
    explanation: 'KeyError is raised when a mapping (dictionary) key is not found in the set of existing keys. IndexError applies to sequences like lists/tuples.'
  }
];

function matchHtml(titleA, titleB, colA, colB) {
  return `<div class="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/70">
    <table class="w-full text-left text-xs sm:text-sm border-collapse">
      <thead><tr class="bg-slate-100 text-slate-700 border-b border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-800">
        <th class="py-2.5 px-4 font-extrabold">${escapeHtml(titleA)}</th><th class="py-2.5 px-4 font-extrabold">${escapeHtml(titleB)}</th></tr></thead>
      <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
        ${colA.map((a, i) => `<tr><td class="py-2.5 px-4 font-semibold text-slate-800 dark:text-slate-100">${escapeHtml(a)}</td>
          <td class="py-2.5 px-4 font-semibold text-indigo-900 dark:text-indigo-200">${escapeHtml(colB[i] || '')}</td></tr>`).join('')}
      </tbody>
    </table>
  </div>`;
}

// ---- Adapter: convert this bank to the shape the shared quiz engine expects ----
const UNIT_TITLES = {};
[...PAST_PAPER_QUESTIONS, ...SAMPLE_PATTERN_QUESTIONS].forEach(q => {
  const n = parseInt(q.unit.replace(/\D/g, ''), 10);
  UNIT_TITLES[n] = `Unit ${n}`;
});

function pythonExtraHtml(q) {
  let html = '';
  if (q.code) {
    html += `<pre class="code-snippet text-xs sm:text-sm leading-relaxed rounded-2xl bg-slate-900 text-slate-100 border border-slate-800 p-4 overflow-x-auto mb-3">${escapeHtml(q.code)}</pre>`;
  }
  if (q.matchTable) {
    html += matchHtml(q.matchTable.leftTitle || 'Column A', q.matchTable.rightTitle || 'Column B', q.matchTable.left, q.matchTable.right);
  }
  return html;
}

const ALL_QUESTIONS = [...PAST_PAPER_QUESTIONS, ...SAMPLE_PATTERN_QUESTIONS].map(q => ({
  id: q.id,
  category: q.paper,
  unit: parseInt(q.unit.replace(/\D/g, ''), 10),
  type: q.type,
  question: q.question,
  options: q.options,
  correct: q.correctIndex,
  explanation: q.explanation,
  tags: [q.qNo, `${q.co} • ${q.bl}`].filter(Boolean),
  extraHtml: pythonExtraHtml(q)
}));

window.QUIZ_CONFIG = { code: 'T2418305', subject: 'Python Programming', mockMinutes: 20, mockSize: 10, marathonMinutes: 30 };

// ---- Exam pattern analysis modal ----
function togglePatternModal(show) {
  document.getElementById('pattern-modal').classList.toggle('hidden', !show);
}
