/* Python Programming (T2418305) quiz logic and question data */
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

    // =========================================================================
    // 3. APPLICATION STATE (ONE-QUESTION-AT-A-TIME PLAYER)
    // =========================================================================
    let currentMode = 'past'; // 'past' | 'sample' | 'mock'
    let pastPaperFilter = 'ALL'; // 'ALL' | '2024 Odd' | '2025 Odd Regular' | '2025 Odd Supp/Comp'
    let sampleUnitFilter = 'ALL'; // 'ALL' | 'Unit 1' .. 'Unit 6'

    // Active question list & pointer
    let activeQuestions = [];
    let currentIndex = 0;
    let isRetrySubset = false;

    // Draft selections (before clicking Submit in Practice Mode) & Locked Answers
    let draftSelections = {}; // { [questionId]: optionIndex }
    let submittedAnswers = {}; // { [questionId]: optionIndex }

    // Mock Exam specific state
    let mockQuestions = [];
    let mockSubmitted = false;
    let mockTimerSeconds = 20 * 60; // 20 minutes for 10 questions
    let mockTimerInterval = null;

    // =========================================================================
    // 4. INITIALIZATION, KEYBOARD SHORTCUTS & MODE SWITCHING
    // =========================================================================
    window.onload = function () {
      generateNewMockPaper(false);
      switchMode('past');

      document.addEventListener('keydown', handleKeyNavigation);
    };

    function handleKeyNavigation(e) {
      // Ignore if modal is open or scorecard is visible
      if (!document.getElementById('pattern-modal').classList.contains('hidden')) return;
      if (!document.getElementById('scorecard-panel').classList.contains('hidden')) return;
      if (activeQuestions.length === 0) return;

      const q = activeQuestions[currentIndex];
      const isLocked = currentMode === 'mock' ? mockSubmitted : submittedAnswers[q.id] !== undefined;

      // Keys 1-4 or A-D select option A-D
      const keyUpper = e.key.toUpperCase();
      const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, 'A': 0, 'B': 1, 'C': 2, 'D': 3 };
      if (keyMap[keyUpper] !== undefined && !isLocked) {
        const idx = keyMap[keyUpper];
        if (idx < q.options.length) {
          selectOption(q.id, idx);
        }
      } else if (e.key === 'ArrowLeft') {
        if (currentIndex > 0) goToQuestion(currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        if (currentIndex < activeQuestions.length - 1) goToQuestion(currentIndex + 1);
      } else if (e.key === 'Enter') {
        // Avoid double-triggering if focus is already on a button
        if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
        e.preventDefault();
        if (currentMode === 'mock') {
          if (currentIndex < activeQuestions.length - 1) {
            goToQuestion(currentIndex + 1);
          } else if (!mockSubmitted) {
            submitMockExam();
          }
        } else {
          if (!isLocked && draftSelections[q.id] !== undefined) {
            submitCurrentPracticeAnswer();
          } else if (isLocked) {
            handleNextButton();
          }
        }
      }
    }

    function switchMode(mode) {
      currentMode = mode;
      isRetrySubset = false;

      // Update Tab Styling
      document.querySelectorAll('.mode-tab').forEach((btn) => {
        btn.classList.remove('bg-indigo-600', 'text-white', 'shadow-sm');
        btn.classList.add('bg-slate-100', 'text-slate-700', 'hover:bg-slate-200', 'dark:bg-slate-800', 'dark:text-slate-300', 'dark:hover:bg-slate-700');
      });
      const activeBtn = document.getElementById(`tab-${mode}`);
      activeBtn.classList.remove('bg-slate-100', 'text-slate-700', 'hover:bg-slate-200', 'dark:bg-slate-800', 'dark:text-slate-300', 'dark:hover:bg-slate-700');
      activeBtn.classList.add('bg-indigo-600', 'text-white', 'shadow-sm');

      // Toggle Mock-specific UI
      const mockPaletteBar = document.getElementById('mock-palette-bar');
      const timerBadge = document.getElementById('timer-badge');

      if (mode === 'mock') {
        mockPaletteBar.classList.remove('hidden');
        timerBadge.classList.remove('hidden');
        if (!mockSubmitted && !mockTimerInterval) {
          startMockTimer();
        }
      } else {
        mockPaletteBar.classList.add('hidden');
        timerBadge.classList.add('hidden');
        stopMockTimer();
      }

      loadQuestionsForMode(true);
    }

    function loadQuestionsForMode(resetIndex = true) {
      isRetrySubset = false;
      if (currentMode === 'past') {
        activeQuestions =
          pastPaperFilter === 'ALL'
            ? [...PAST_PAPER_QUESTIONS]
            : PAST_PAPER_QUESTIONS.filter((q) => q.paper === pastPaperFilter);
      } else if (currentMode === 'sample') {
        activeQuestions =
          sampleUnitFilter === 'ALL'
            ? [...SAMPLE_PATTERN_QUESTIONS]
            : SAMPLE_PATTERN_QUESTIONS.filter((q) => q.unit === sampleUnitFilter);
      } else {
        activeQuestions = [...mockQuestions];
      }

      if (resetIndex) {
        currentIndex = 0;
      }

      showQuestionStage();
      renderFilters();
      renderActiveQuestion();
      updateStats();
    }

    // =========================================================================
    // 5. FILTERS (SAFE DATA-* ATTRIBUTES)
    // =========================================================================
    function renderFilters() {
      const container = document.getElementById('filter-container');
      container.innerHTML = '';

      if (currentMode === 'past') {
        const papers = [
          { id: 'ALL', label: 'All Papers (30)' },
          { id: '2024 Odd', label: '2024 Odd (10)' },
          { id: '2025 Odd Regular', label: '2025 Regular (10)' },
          { id: '2025 Odd Supp/Comp', label: '2025 Supp/Comp (10)' },
        ];
        papers.forEach((p) => {
          const btn = document.createElement('button');
          const isActive = pastPaperFilter === p.id && !isRetrySubset;
          btn.className = `px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition border ${
            isActive
              ? 'bg-indigo-50 text-indigo-700 border-indigo-300 dark:bg-indigo-950 dark:text-indigo-300 dark:border-indigo-700'
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800 dark:hover:bg-slate-800'
          }`;
          btn.textContent = p.label;
          btn.addEventListener('click', () => setPastFilter(p.id));
          container.appendChild(btn);
        });
      } else if (currentMode === 'sample') {
        const units = ['ALL', 'Unit 1', 'Unit 2', 'Unit 3', 'Unit 4', 'Unit 5', 'Unit 6'];
        units.forEach((u) => {
          const btn = document.createElement('button');
          const isActive = sampleUnitFilter === u && !isRetrySubset;
          btn.className = `px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition border ${
            isActive
              ? 'bg-indigo-50 text-indigo-700 border-indigo-300 dark:bg-indigo-950 dark:text-indigo-300 dark:border-indigo-700'
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800 dark:hover:bg-slate-800'
          }`;
          btn.textContent = u === 'ALL' ? 'All Units (20)' : u;
          btn.addEventListener('click', () => setSampleFilter(u));
          container.appendChild(btn);
        });
      } else {
        const badge = document.createElement('span');
        badge.className =
          'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs sm:text-sm font-semibold dark:bg-indigo-950 dark:text-indigo-200 dark:border-indigo-800';
        badge.textContent = '📝 Official Pattern: 10 Compulsory Qs • 2 Marks Each • CO1–CO6';
        container.appendChild(badge);
      }
    }

    function setPastFilter(paperId) {
      pastPaperFilter = paperId;
      loadQuestionsForMode(true);
    }

    function setSampleFilter(unitId) {
      sampleUnitFilter = unitId;
      loadQuestionsForMode(true);
    }

    // =========================================================================
    // 6. MOCK EXAM GENERATOR, PALETTE & COUNTDOWN TIMER
    // =========================================================================
    function generateNewMockPaper(shouldRender = true) {
      stopMockTimer();
      mockSubmitted = false;
      mockTimerSeconds = 20 * 60;
      updateTimerDisplay();

      // Clear previous mock answers
      mockQuestions.forEach((q) => {
        delete draftSelections[q.id];
        delete submittedAnswers[q.id];
      });

      const combinedPool = [...PAST_PAPER_QUESTIONS, ...SAMPLE_PATTERN_QUESTIONS];
      const shuffled = [...combinedPool].sort(() => Math.random() - 0.5);

      const selected = [];
      const usedIds = new Set();
      const targetCOs = ['CO1', 'CO1', 'CO2', 'CO2', 'CO3', 'CO3', 'CO4', 'CO5', 'CO5', 'CO6'];

      targetCOs.forEach((co) => {
        const match = shuffled.find((q) => q.co === co && !usedIds.has(q.id));
        if (match) {
          selected.push(match);
          usedIds.add(match.id);
        }
      });

      for (const q of shuffled) {
        if (selected.length >= 10) break;
        if (!usedIds.has(q.id)) {
          selected.push(q);
          usedIds.add(q.id);
        }
      }

      mockQuestions = selected;

      const submitBtn = document.getElementById('submit-mock-btn');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Exam';
        submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
      }

      if (shouldRender) {
        activeQuestions = [...mockQuestions];
        currentIndex = 0;
        showQuestionStage();
        renderActiveQuestion();
        updateStats();
        startMockTimer();
      }
    }

    function renderMockPalette() {
      const grid = document.getElementById('mock-palette-grid');
      if (!grid || currentMode !== 'mock') return;

      grid.innerHTML = '';
      activeQuestions.forEach((q, idx) => {
        const isCurrent = idx === currentIndex;
        const ans = submittedAnswers[q.id];
        const isAnswered = ans !== undefined;

        let style = 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-800 dark:hover:bg-slate-700';
        if (mockSubmitted) {
          if (ans === q.correctIndex) {
            style = 'bg-emerald-100 text-emerald-800 border-emerald-400 dark:bg-emerald-900/60 dark:text-emerald-200';
          } else if (isAnswered) {
            style = 'bg-rose-100 text-rose-800 border-rose-400 dark:bg-rose-900/60 dark:text-rose-200';
          } else {
            style = 'bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-700';
          }
        } else if (isAnswered) {
          style = 'bg-indigo-100 text-indigo-800 border-indigo-300 dark:bg-indigo-900/60 dark:text-indigo-200 dark:border-indigo-700';
        }

        if (isCurrent) {
          style += ' ring-2 ring-indigo-600 font-extrabold';
        }

        const btn = document.createElement('button');
        btn.className = `py-1.5 rounded-lg border text-xs font-bold transition ${style}`;
        btn.textContent = String(idx + 1);
        btn.addEventListener('click', () => goToQuestion(idx));
        grid.appendChild(btn);
      });
    }

    function startMockTimer() {
      stopMockTimer();
      mockTimerInterval = setInterval(() => {
        if (mockTimerSeconds <= 0) {
          stopMockTimer();
          submitMockExam();
          return;
        }
        mockTimerSeconds--;
        updateTimerDisplay();
      }, 1000);
    }

    function stopMockTimer() {
      if (mockTimerInterval) {
        clearInterval(mockTimerInterval);
        mockTimerInterval = null;
      }
    }

    function updateTimerDisplay() {
      const mins = String(Math.floor(mockTimerSeconds / 60)).padStart(2, '0');
      const secs = String(mockTimerSeconds % 60).padStart(2, '0');
      const el = document.getElementById('timer-display');
      if (el) el.textContent = `${mins}:${secs}`;
    }

    function submitMockExam() {
      if (mockSubmitted) return;
      mockSubmitted = true;
      stopMockTimer();

      const submitBtn = document.getElementById('submit-mock-btn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitted';
        submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
      }

      updateStats();
      showScorecard(true);
    }

    // =========================================================================
    // 7. SINGLE QUESTION RENDERING & STEP-BY-STEP INTERACTION (SAFE DOM EVENTS)
    // =========================================================================
    function renderActiveQuestion() {
      const stageEl = document.getElementById('single-question-stage');
      if (!activeQuestions || activeQuestions.length === 0) {
        stageEl.innerHTML = `
          <div class="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400">
            No questions available for this filter.
          </div>
        `;
        return;
      }

      const q = activeQuestions[currentIndex];
      const total = activeQuestions.length;
      const isLast = currentIndex === total - 1;
      const letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];

      // Determine selected option & lock/reveal state
      const isLocked = currentMode === 'mock' ? mockSubmitted : submittedAnswers[q.id] !== undefined;
      const selectedIdx = isLocked ? submittedAnswers[q.id] : draftSelections[q.id];
      const revealAnswer = currentMode !== 'mock' ? isLocked : mockSubmitted;

      const displayLabel = currentMode === 'mock' ? `Q.1 (${letters[currentIndex]})` : q.qNo;

      // Match table HTML if applicable
      let matchHtml = '';
      if (q.matchTable) {
        matchHtml = `
          <div class="my-4 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <table class="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr class="bg-slate-200/70 text-slate-700 border-b border-slate-200 dark:bg-slate-700/70 dark:text-slate-300 dark:border-slate-800">
                  <th class="py-2.5 px-3.5 font-bold w-1/2">${escapeHtml(q.matchTable.leftTitle)}</th>
                  <th class="py-2.5 px-3.5 font-bold w-1/2">${escapeHtml(q.matchTable.rightTitle)}</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
                ${q.matchTable.left
                  .map(
                    (leftItem, rIdx) => `
                  <tr>
                    <td class="py-2.5 px-3.5 font-medium text-slate-800 dark:text-slate-100">${escapeHtml(leftItem)}</td>
                    <td class="py-2.5 px-3.5 text-slate-700 dark:text-slate-300">${escapeHtml(q.matchTable.right[rIdx] || '')}</td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        `;
      }

      // Code block HTML if applicable
      let codeHtml = '';
      if (q.code) {
        codeHtml = `
          <pre class="my-4 p-4 rounded-xl bg-slate-900 text-emerald-300 text-xs sm:text-sm code-snippet overflow-x-auto border border-slate-800"><code>${escapeHtml(
            q.code
          )}</code></pre>
        `;
      }

      // Options buttons (using data-opt-index for safe DOM listener attachment)
      const optionLabels = ['A', 'B', 'C', 'D'];
      const optionsHtml = q.options
        .map((opt, optIdx) => {
          let btnClasses =
            'option-btn w-full text-left p-4 rounded-xl border text-sm sm:text-base font-medium transition flex items-start gap-3.5 ';
          let badgeClasses =
            'w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ';
          let statusIcon = '';

          if (!revealAnswer) {
            if (selectedIdx === optIdx) {
              btnClasses += 'bg-indigo-50 border-indigo-600 text-indigo-950 ring-2 ring-indigo-500/20 dark:bg-indigo-950';
              badgeClasses += 'bg-indigo-600 text-white';
            } else {
              btnClasses += 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:border-indigo-700 dark:hover:bg-slate-800';
              badgeClasses += 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400';
            }
          } else {
            if (optIdx === q.correctIndex) {
              btnClasses += 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold dark:bg-emerald-950';
              badgeClasses += 'bg-emerald-600 text-white';
              statusIcon = '<span class="ml-auto text-emerald-600 font-bold text-xs shrink-0 self-center dark:text-emerald-400">✓ Correct</span>';
            } else if (selectedIdx === optIdx && optIdx !== q.correctIndex) {
              btnClasses += 'bg-rose-50 border-rose-500 text-rose-950 dark:bg-rose-950';
              badgeClasses += 'bg-rose-600 text-white';
              statusIcon = '<span class="ml-auto text-rose-600 font-bold text-xs shrink-0 self-center dark:text-rose-400">✕ Your Choice</span>';
            } else {
              btnClasses += 'bg-slate-50/70 border-slate-200 text-slate-500 opacity-75 dark:bg-slate-950/70 dark:border-slate-800 dark:text-slate-400';
              badgeClasses += 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400';
            }
          }

          const disabledAttr = revealAnswer ? 'disabled' : '';

          return `
            <button ${disabledAttr} data-opt-index="${optIdx}" class="${btnClasses}">
              <span class="${badgeClasses}">${optionLabels[optIdx]}</span>
              <span class="flex-1 leading-snug">${escapeHtml(opt)}</span>
              ${statusIcon}
            </button>
          `;
        })
        .join('');

      // Step-by-step explanation box
      let explanationHtml = '';
      if (revealAnswer) {
        const isCorrect = selectedIdx === q.correctIndex;
        const isSkipped = selectedIdx === undefined;
        const bannerStyle = isCorrect
          ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950 dark:bg-emerald-950/90 dark:border-emerald-800'
          : isSkipped
          ? 'bg-amber-50/90 border-amber-200 text-amber-950 dark:bg-amber-950/90 dark:border-amber-800'
          : 'bg-rose-50/90 border-rose-200 text-rose-950 dark:bg-rose-950/90 dark:border-rose-800';

        const statusHeading = isCorrect
          ? 'Correct! (+2 Marks)'
          : isSkipped
          ? `Not Attempted • Correct Answer: ${optionLabels[q.correctIndex]} (${escapeHtml(q.options[q.correctIndex])})`
          : `Incorrect • Correct Answer: ${optionLabels[q.correctIndex]} (${escapeHtml(q.options[q.correctIndex])})`;

        explanationHtml = `
          <div class="mt-5 p-4 rounded-xl border ${bannerStyle} text-xs sm:text-sm animate-fade-up">
            <div class="font-bold mb-1">${statusHeading}</div>
            <p class="leading-relaxed opacity-95"><span class="font-semibold">Explanation:</span> ${escapeHtml(
              q.explanation
            )}</p>
          </div>
        `;
      }

      // Bottom Navigation & Action Controls
      let primaryActionHtml = '';
      if (currentMode === 'mock') {
        if (!mockSubmitted) {
          primaryActionHtml = isLast
            ? `<button id="primary-action-btn" data-action="submit-mock" class="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition">
                Submit Full Exam ✓
              </button>`
            : `<button id="primary-action-btn" data-action="next-mock" class="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold shadow-sm transition">
                Save & Next →
              </button>`;
        } else {
          primaryActionHtml = isLast
            ? `<button id="primary-action-btn" data-action="scorecard-mock" class="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold shadow-sm transition">
                Back to Scorecard →
              </button>`
            : `<button id="primary-action-btn" data-action="next-mock" class="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold shadow-sm transition">
                Next Review →
              </button>`;
        }
      } else {
        if (!isLocked) {
          const hasDraft = draftSelections[q.id] !== undefined;
          primaryActionHtml = `
            <button id="primary-action-btn" data-action="submit-practice" ${hasDraft ? '' : 'disabled'}
              class="px-6 py-3 rounded-xl text-sm font-bold shadow-sm transition ${
                hasDraft
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed dark:bg-slate-700'
              }">
              Submit Answer
            </button>
          `;
        } else {
          primaryActionHtml = isLast
            ? `<button id="primary-action-btn" data-action="scorecard-practice" class="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition">
                Finish & View Scorecard 🏆
              </button>`
            : `<button id="primary-action-btn" data-action="next-practice" class="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold shadow-sm transition">
                Next Question →
              </button>`;
        }
      }

      const prevDisabled = currentIndex === 0;

      stageEl.innerHTML = `
        <article class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 shadow-sm animate-fade-up dark:bg-slate-900 dark:border-slate-800">
          <!-- Question Counter & Metadata Header -->
          <div class="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-100 dark:border-slate-800">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-extrabold tracking-wide">
                Question ${currentIndex + 1} of ${total}
              </span>
              <span class="px-2.5 py-1 rounded-lg bg-indigo-950 text-white text-xs font-bold">
                ${escapeHtml(displayLabel)}
              </span>
              <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-800">
                ${escapeHtml(q.paper)}${q.unit ? ' • ' + escapeHtml(q.unit) : ''}
              </span>
              <span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-100 dark:bg-indigo-950 dark:text-indigo-300 dark:border-indigo-900">
                ${escapeHtml(q.type)}
              </span>
            </div>

            <!-- SBTE CO / BL / Marks Badges -->
            <div class="flex items-center gap-1.5 text-xs font-bold">
              <span class="px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200 dark:bg-sky-950 dark:text-sky-300 dark:border-sky-800" title="Course Outcome">${escapeHtml(q.co)}</span>
              <span class="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-200 dark:bg-purple-950 dark:text-purple-300 dark:border-purple-800" title="Bloom's Taxonomy Level">${escapeHtml(q.bl)}</span>
              <span class="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-800">2 Marks</span>
            </div>
          </div>

          <!-- Question Stem -->
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 leading-snug whitespace-pre-line dark:text-slate-100">${escapeHtml(
            q.question
          )}</h2>

          ${matchHtml}
          ${codeHtml}

          <!-- Options Grid -->
          <div class="mt-5 grid grid-cols-1 gap-3">
            ${optionsHtml}
          </div>

          ${explanationHtml}

          <!-- Step-by-Step Navigation Footer -->
          <div class="mt-7 pt-5 border-t border-slate-200 flex items-center justify-between gap-3 dark:border-slate-800">
            <button id="prev-question-btn" ${prevDisabled ? 'disabled' : ''}
              class="px-4 py-3 rounded-xl text-sm font-semibold border transition ${
                prevDisabled
                  ? 'bg-slate-50 text-slate-300 border-slate-200 cursor-not-allowed dark:bg-slate-950 dark:border-slate-800'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-800'
              } dark:border-slate-800 dark:text-slate-300 dark:border-slate-700">
              ← Previous
            </button>

            <div class="text-xs text-slate-400 font-medium hidden sm:block">
              ${
                currentMode === 'mock'
                  ? mockSubmitted
                    ? 'Review Mode'
                    : 'Select an option to save'
                  : isLocked
                  ? 'Answer locked'
                  : 'Select an option & submit'
              }
            </div>

            ${primaryActionHtml}
          </div>
        </article>
      `;

      // Attach clean event listeners to newly rendered buttons
      stageEl.querySelectorAll('.option-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const optIdx = parseInt(btn.getAttribute('data-opt-index'), 10);
          selectOption(q.id, optIdx);
        });
      });

      const prevBtn = document.getElementById('prev-question-btn');
      if (prevBtn && !prevDisabled) {
        prevBtn.addEventListener('click', () => goToQuestion(currentIndex - 1));
      }

      const primaryBtn = document.getElementById('primary-action-btn');
      if (primaryBtn) {
        const action = primaryBtn.getAttribute('data-action');
        primaryBtn.addEventListener('click', () => {
          if (action === 'submit-mock') submitMockExam();
          else if (action === 'next-mock') goToQuestion(currentIndex + 1);
          else if (action === 'scorecard-mock') showScorecard(true);
          else if (action === 'submit-practice') submitCurrentPracticeAnswer();
          else if (action === 'next-practice') handleNextButton();
          else if (action === 'scorecard-practice') showScorecard(false);
        });
      }

      renderMockPalette();
    }

    function selectOption(questionId, optionIndex) {
      if (currentMode === 'mock') {
        if (mockSubmitted) return;
        submittedAnswers[questionId] = optionIndex;
        draftSelections[questionId] = optionIndex;
      } else {
        if (submittedAnswers[questionId] !== undefined) return;
        draftSelections[questionId] = optionIndex;
      }
      renderActiveQuestion();
      updateStats();
    }

    function submitCurrentPracticeAnswer() {
      const q = activeQuestions[currentIndex];
      if (!q || draftSelections[q.id] === undefined) return;
      submittedAnswers[q.id] = draftSelections[q.id];
      renderActiveQuestion();
      updateStats();
    }

    function handleNextButton() {
      if (currentIndex < activeQuestions.length - 1) {
        currentIndex++;
        renderActiveQuestion();
        updateStats();
      } else {
        showScorecard(false);
      }
    }

    function goToQuestion(idx) {
      if (idx < 0 || idx >= activeQuestions.length) return;
      currentIndex = idx;
      showQuestionStage();
      renderActiveQuestion();
      updateStats();
    }

    function showQuestionStage() {
      document.getElementById('scorecard-panel').classList.add('hidden');
      document.getElementById('single-question-stage').classList.remove('hidden');
      document.getElementById('keyboard-hint').classList.remove('hidden');
    }

    // =========================================================================
    // 8. STATS, PROGRESS BAR & DIAGNOSTIC SCORECARD
    // =========================================================================
    function updateStats() {
      const totalQs = activeQuestions.length;
      const totalMarks = totalQs * 2;

      let answeredCount = 0;
      let correctCount = 0;

      activeQuestions.forEach((q) => {
        if (submittedAnswers[q.id] !== undefined) {
          answeredCount++;
          if (submittedAnswers[q.id] === q.correctIndex) {
            correctCount++;
          }
        }
      });

      const earnedMarks = correctCount * 2;
      document.getElementById('stat-progress').textContent = `Q ${Math.min(currentIndex + 1, totalQs)} of ${totalQs}`;
      document.getElementById('stat-marks').textContent =
        currentMode === 'mock' && !mockSubmitted ? `${answeredCount}/${totalQs} Saved` : `${earnedMarks} / ${totalMarks}`;

      const pct = totalQs > 0 ? Math.round(((currentIndex + 1) / totalQs) * 100) : 0;
      document.getElementById('progress-bar').style.width = `${pct}%`;
    }

    function showScorecard(isMock = false) {
      const totalQs = activeQuestions.length;
      const totalMarks = totalQs * 2;

      let correct = 0;
      let wrongQuestions = [];
      const coStats = {
        CO1: { total: 0, correct: 0 },
        CO2: { total: 0, correct: 0 },
        CO3: { total: 0, correct: 0 },
        CO4: { total: 0, correct: 0 },
        CO5: { total: 0, correct: 0 },
        CO6: { total: 0, correct: 0 },
      };

      activeQuestions.forEach((q) => {
        if (coStats[q.co]) coStats[q.co].total++;
        if (submittedAnswers[q.id] === q.correctIndex) {
          correct++;
          if (coStats[q.co]) coStats[q.co].correct++;
        } else {
          wrongQuestions.push(q);
        }
      });

      const earnedMarks = correct * 2;
      const accuracy = totalQs > 0 ? Math.round((correct / totalQs) * 100) : 0;

      let grade = 'Fail';
      if (accuracy >= 90) grade = 'A';
      else if (accuracy >= 75) grade = 'B';
      else if (accuracy >= 60) grade = 'C';
      else if (accuracy >= 40) grade = 'D';

      document.getElementById('scorecard-title').textContent = isMock
        ? 'Mock Exam Scorecard (Group-A: 20 Marks)'
        : isRetrySubset
        ? 'Retry Session Scorecard'
        : 'Practice Set Scorecard';
      document.getElementById('sc-marks').textContent = `${earnedMarks}/${totalMarks}`;
      document.getElementById('sc-accuracy').textContent = `${accuracy}%`;
      document.getElementById('sc-grade').textContent = grade;

      // Toggle Retry Wrong Questions button
      const retryBtn = document.getElementById('retry-wrong-btn');
      if (wrongQuestions.length > 0 && currentMode !== 'mock') {
        retryBtn.classList.remove('hidden');
        document.getElementById('wrong-count-label').textContent = wrongQuestions.length;
      } else {
        retryBtn.classList.add('hidden');
      }

      const coHtml = Object.entries(coStats)
        .map(([co, data]) => {
          const coPct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : null;
          return `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center dark:bg-slate-950 dark:border-slate-800">
              <div class="text-xs font-extrabold text-indigo-700 dark:text-indigo-300">${co}</div>
              <div class="text-base font-bold text-slate-900 mt-0.5 dark:text-slate-100">
                ${data.total > 0 ? `${data.correct}/${data.total}` : 'N/A'}
              </div>
              <div class="text-[11px] font-medium ${
                coPct === null ? 'text-slate-400' : coPct >= 60 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
              }">
                ${coPct === null ? 'Not in set' : `${coPct}% mastery`}
              </div>
            </div>
          `;
        })
        .join('');

      document.getElementById('co-breakdown').innerHTML = coHtml;

      document.getElementById('single-question-stage').classList.add('hidden');
      document.getElementById('keyboard-hint').classList.add('hidden');
      document.getElementById('scorecard-panel').classList.remove('hidden');
      renderMockPalette();
    }

    function reviewFromQuestionOne() {
      currentIndex = 0;
      showQuestionStage();
      renderActiveQuestion();
      updateStats();
    }

    function retryWrongQuestions() {
      const wrong = activeQuestions.filter((q) => submittedAnswers[q.id] !== q.correctIndex);
      if (wrong.length === 0) return;

      wrong.forEach((q) => {
        delete draftSelections[q.id];
        delete submittedAnswers[q.id];
      });

      isRetrySubset = true;
      activeQuestions = wrong;
      currentIndex = 0;

      renderFilters();
      showQuestionStage();
      renderActiveQuestion();
      updateStats();
    }

    function resetCurrentMode() {
      if (currentMode === 'mock') {
        generateNewMockPaper(true);
        return;
      }
      // Clear answers for the full filter set
      isRetrySubset = false;
      loadQuestionsForMode(false);
      activeQuestions.forEach((q) => {
        delete draftSelections[q.id];
        delete submittedAnswers[q.id];
      });
      currentIndex = 0;
      showQuestionStage();
      renderFilters();
      renderActiveQuestion();
      updateStats();
    }

    // =========================================================================
    // 9. UTILITIES & MODAL
    // =========================================================================
    function togglePatternModal(show) {
      const modal = document.getElementById('pattern-modal');
      if (show) modal.classList.remove('hidden');
      else modal.classList.add('hidden');
    }
  
