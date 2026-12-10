/* Data Structures and Algorithms (T2418301): question data and settings. Quiz logic is in assets/quiz-engine.js */
/* Data Structures and Algorithms (T2418301) quiz logic and question data */
const UNIT_TITLES = {
    1: "Unit 1: Basics & Complexity",
    2: "Unit 2: Linear DS",
    3: "Unit 3: Trees, Heaps & Graphs",
    4: "Unit 4: Searching, Sorting & Hashing",
    5: "Unit 5: Algorithm Design"
};

const ALL_QUESTIONS = [
    // =========================================================================
    // SET A: 2024 OFFICIAL PYQs (Q1 - Q10)
    // =========================================================================
    {
        id: 1,
        unit: 1,
        category: "2024 PYQ",
        type: "MCQ",
        question: "Which notation is used to represent the worst-case time complexity?",
        options: ["Big-O", "Omega", "Theta", "None"],
        correct: 0,
        explanation: "Big-O notation represents the asymptotic upper bound (worst-case time complexity) of an algorithm."
    },
    {
        id: 2,
        unit: 1,
        category: "2024 PYQ",
        type: "MCQ",
        question: "Which of the following is not an asymptotic notation?",
        options: ["Big-O", "Theta", "Lambda", "Omega"],
        correct: 2,
        explanation: "Big-O (O), Omega (Ω), and Theta (Θ) are standard asymptotic notations; Lambda is not."
    },
    {
        id: 3,
        unit: 2,
        category: "2024 PYQ",
        type: "Odd-One-Out",
        question: "Identify the odd one out:",
        options: ["Linear Data Structure", "Binary Tree", "Singly Linked List", "Stack"],
        correct: 1,
        explanation: "Binary Tree is a Non-Linear hierarchical data structure, whereas Singly Linked List and Stack are Linear data structures."
    },
    {
        id: 4,
        unit: 2,
        category: "2024 PYQ",
        type: "MCQ",
        question: "Which data structure uses the LIFO principle?",
        options: ["Queue", "Stack", "Array", "Linked List"],
        correct: 1,
        explanation: "Stack operates on the Last In, First Out (LIFO) principle where insertion and deletion occur at the TOP."
    },
    {
        id: 5,
        unit: 2,
        category: "2024 PYQ",
        type: "True/False",
        question: "True/False: In a singly linked list, each node contains data and a reference to the next node.",
        options: ["True", "False"],
        correct: 0,
        explanation: "Every node in a singly linked list has two fields: a data value and a pointer/reference (next) to the successor node."
    },
    {
        id: 6,
        unit: 3,
        category: "2024 PYQ",
        type: "True/False",
        question: "True/False: A binary search tree (BST) must maintain the property that for each node, the left child is smaller and the right child is larger.",
        options: ["True", "False"],
        correct: 0,
        explanation: "In a BST, for every node N, all keys in its left subtree are smaller than N and all keys in its right subtree are larger than N."
    },
    {
        id: 7,
        unit: 4,
        category: "2024 PYQ",
        type: "Match-the-Following",
        question: "Match the following terms with their correct descriptions: (a) Merge Sort, (b) Binary Search, (c) Stack, (d) Queue.",
        options: [
            "(a)-(iv) O(n log n) sort, (b)-(iii) O(log n) search, (c)-(i) LIFO, (d)-(ii) FIFO",
            "(a)-(iii) O(log n) search, (b)-(iv) O(n log n) sort, (c)-(ii) FIFO, (d)-(i) LIFO",
            "(a)-(i) LIFO, (b)-(ii) FIFO, (c)-(iii) O(log n), (d)-(iv) O(n log n)",
            "(a)-(iv) O(n log n) sort, (b)-(i) LIFO, (c)-(iii) O(log n), (d)-(ii) FIFO"
        ],
        correct: 0,
        explanation: "Merge Sort sorts an array in O(n log n) time, Binary Search has O(log n) complexity, Stack follows LIFO, and Queue follows FIFO."
    },
    {
        id: 8,
        unit: 3,
        category: "2024 PYQ",
        type: "Match-the-Following",
        question: "Match the following graph traversal/shortest path methods with their characteristics: (a) BFS, (b) DFS, (c) Dijkstra's, (d) Bellman-Ford.",
        options: [
            "(a)-(ii) Explores level by level, (b)-(i) Uses stack recursively, (c)-(iii) Shortest paths in weighted graph, (d)-(iv) Works on graphs with negative weights",
            "(a)-(i) Uses stack, (b)-(ii) Level by level, (c)-(iv) Negative weights, (d)-(iii) Weighted shortest path",
            "(a)-(iii), (b)-(iv), (c)-(i), (d)-(ii)",
            "(a)-(ii) Level by level, (b)-(iii) Weighted graph, (c)-(i) Uses stack, (d)-(iv) Negative weights"
        ],
        correct: 0,
        explanation: "BFS explores level by level using a queue, DFS uses a stack/recursion, Dijkstra finds shortest paths in non-negative weighted graphs, and Bellman-Ford works with negative edge weights."
    },
    {
        id: 9,
        unit: 4,
        category: "2024 PYQ",
        type: "True/False",
        question: "True/False: The worst-case time complexity of Quick Sort is O(n^2).",
        options: ["True", "False"],
        correct: 0,
        explanation: "Quick Sort degrades to O(n^2) in the worst case when the pivot repeatedly divides the array into unbalanced partitions of size 0 and n-1."
    },
    {
        id: 10,
        unit: 5,
        category: "2024 PYQ",
        type: "Odd-One-Out",
        question: "Odd One Out (based on algorithmic paradigms):",
        options: ["Greedy Algorithm", "Divide and Conquer", "Backtracking", "Selection Sort"],
        correct: 3,
        explanation: "Selection Sort is a specific sorting algorithm, whereas Greedy, Divide and Conquer, and Backtracking are general algorithm design paradigms."
    },

    // =========================================================================
    // SET B: 2025 OFFICIAL PYQs (Q11 - Q20)
    // =========================================================================
    {
        id: 11,
        unit: 3,
        category: "2025 PYQ",
        type: "Fill-in-Blank",
        question: "Consider a max heap, maximum value will always be available at ____ node of a tree. (Root / Internal)",
        options: ["Root", "Internal"],
        correct: 0,
        explanation: "In a Max-Heap, every parent node is greater than or equal to its children, so the maximum element is always at the Root node."
    },
    {
        id: 12,
        unit: 3,
        category: "2025 PYQ",
        type: "Fill-in-Blank",
        question: "Tree is a ____ data structure. (Linear / Nonlinear)",
        options: ["Linear", "Nonlinear"],
        correct: 1,
        explanation: "A Tree arranges elements hierarchically in parent-child levels, so it is a Nonlinear data structure."
    },
    {
        id: 13,
        unit: 4,
        category: "2025 PYQ",
        type: "Fill-in-Blank",
        question: "In a linear search, searching an element in n list takes O(....) time in worst case.",
        options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
        correct: 2,
        explanation: "In the worst case, Linear Search inspects all n elements in the list, taking O(n) time."
    },
    {
        id: 14,
        unit: 2,
        category: "2025 PYQ",
        type: "Fill-in-Blank",
        question: "An array is a collection of ____ data types. (Similar / Different)",
        options: ["Similar", "Different"],
        correct: 0,
        explanation: "An array is a homogeneous data structure that stores a collection of similar (same) data types."
    },
    {
        id: 15,
        unit: 3,
        category: "2025 PYQ",
        type: "True/False",
        question: "A binary tree has at most two children. (True / False)",
        options: ["True", "False"],
        correct: 0,
        explanation: "True. Each node in a binary tree can have 0, 1, or at most 2 children (left child and right child)."
    },
    {
        id: 16,
        unit: 5,
        category: "2025 PYQ",
        type: "Fill-in-Blank",
        question: "0/1 knapsack is an example of ____ Programming. (Greedy / Dynamic)",
        options: ["Greedy", "Dynamic"],
        correct: 1,
        explanation: "The 0/1 Knapsack problem is solved using Dynamic Programming because greedy choices do not guarantee an optimal solution for 0/1 items."
    },
    {
        id: 17,
        unit: 1,
        category: "2025 PYQ",
        type: "True/False",
        question: "An algorithm may be solved in different time complexity. (True / False)",
        options: ["True", "False"],
        correct: 0,
        explanation: "True. A problem can be solved by different algorithms with varying time complexities, or an algorithm can have different best, average, and worst-case complexities."
    },
    {
        id: 18,
        unit: 2,
        category: "2025 PYQ",
        type: "Fill-in-Blank",
        question: "Deleting an element from a linked list will ____ the list. (grow / shrink)",
        options: ["grow", "shrink"],
        correct: 1,
        explanation: "Deleting a node from a linked list removes it and frees its memory, causing the list to shrink."
    },
    {
        id: 19,
        unit: 4,
        category: "2025 PYQ",
        type: "Fill-in-Blank",
        question: "Worst case time complexity of merge sort algorithm is ____.",
        options: ["O(n)", "O(n^2)", "O(n log n)", "O(log n)"],
        correct: 2,
        explanation: "Merge Sort divides the array into halves in log n levels and merges in O(n) work per level, giving O(n log n) in the worst case."
    },
    {
        id: 20,
        unit: 5,
        category: "2025 PYQ",
        type: "True/False",
        question: "Greedy approach always gives optimal solution. (True / False)",
        options: ["True", "False"],
        correct: 1,
        explanation: "False. The greedy approach makes locally optimal choices and only produces a global optimum for problems with the Greedy-Choice property."
    },

    // =========================================================================
    // SET C: EXAMINER PREDICTED & SBTE PATTERN BOOSTER (Q21 - Q100)
    // UNIT 1: Fundamentals of Algorithms & Analysis (Q21 - Q36)
    // =========================================================================
    {
        id: 21,
        unit: 1,
        category: "Examiner Predicted",
        type: "MCQ",
        question: "Which notation represents the best-case (lower bound) time complexity?",
        options: ["Big-O", "Omega (Ω)", "Theta (Θ)", "Beta"],
        correct: 1,
        explanation: "Omega (Ω) notation describes the asymptotic lower bound (best-case running time) of an algorithm."
    },
    {
        id: 22,
        unit: 1,
        category: "Examiner Predicted",
        type: "MCQ",
        question: "Which asymptotic notation represents the tight bound (average-case) complexity?",
        options: ["Big-O", "Omega (Ω)", "Theta (Θ)", "Lambda"],
        correct: 2,
        explanation: "Theta (Θ) notation bounds a function from both above and below, representing the tight or exact bound."
    },
    {
        id: 23,
        unit: 1,
        category: "Examiner Predicted",
        type: "Fill-in-Blank",
        question: "Recurrence relations of divide-and-conquer algorithms are solved using ____ theorem. (Master / Euler)",
        options: ["Master", "Euler"],
        correct: 0,
        explanation: "The Master Theorem is used to determine the time complexity of divide-and-conquer recurrence relations of the form T(n) = aT(n/b) + f(n)."
    },
    {
        id: 24,
        unit: 1,
        category: "Examiner Predicted",
        type: "True/False",
        question: "True/False: Space complexity measures the maximum amount of memory an algorithm uses during execution.",
        options: ["True", "False"],
        correct: 0,
        explanation: "True. Space complexity is the total memory space required by an algorithm including fixed and variable parts."
    },
    {
        id: 25,
        unit: 1,
        category: "Examiner Predicted",
        type: "MCQ",
        question: "Time complexity of an algorithm that executes in constant time regardless of input size n is:",
        options: ["O(n)", "O(1)", "O(log n)", "O(n^2)"],
        correct: 1,
        explanation: "O(1) represents constant time complexity where execution time does not depend on the input size n."
    },
    {
        id: 26,
        unit: 1,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "In the Master Theorem for T(n) = aT(n/b) + f(n), the constant 'a' (number of subproblems) must always be ____. (a >= 1 / a < 0)",
        options: ["a >= 1", "a < 0"],
        correct: 0,
        explanation: "In the Master Theorem, 'a' represents the number of recursive subproblems, so a >= 1 and b > 1."
    },
    {
        id: 27,
        unit: 1,
        category: "SBTE Pattern Booster",
        type: "Odd-One-Out",
        question: "Odd One Out (based on Data Types):",
        options: ["int", "float", "char", "Stack"],
        correct: 3,
        explanation: "Stack is an Abstract Data Type (ADT) / user-defined linear data structure, whereas int, float, and char are primitive system-defined data types."
    },
    {
        id: 28,
        unit: 1,
        category: "SBTE Pattern Booster",
        type: "MCQ",
        question: "The Big-O time complexity of the polynomial f(n) = 6n^2 + 2n + 1 is ____.",
        options: ["O(n)", "O(n^2)", "O(6n^2)", "O(n^3)"],
        correct: 1,
        explanation: "In Big-O notation, lower-order terms (2n + 1) and constant coefficients (6) are dropped, leaving O(n^2)."
    },
    {
        id: 29,
        unit: 1,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "A function that calls itself directly or indirectly is called a ____ function. (Recursive / Iterative)",
        options: ["Recursive", "Iterative"],
        correct: 0,
        explanation: "Recursion is the process in which a function calls itself until a base condition is met."
    },
    {
        id: 30,
        unit: 1,
        category: "SBTE Pattern Booster",
        type: "Match-the-Following",
        question: "Match the following Time Complexities with their growth names: (a) O(1), (b) O(log n), (c) O(n), (d) O(2^n).",
        options: [
            "(a) Constant, (b) Logarithmic, (c) Linear, (d) Exponential",
            "(a) Linear, (b) Constant, (c) Logarithmic, (d) Quadratic",
            "(a) Constant, (b) Linear, (c) Logarithmic, (d) Exponential",
            "(a) Exponential, (b) Logarithmic, (c) Linear, (d) Constant"
        ],
        correct: 0,
        explanation: "O(1) is Constant time, O(log n) is Logarithmic, O(n) is Linear, and O(2^n) is Exponential."
    },
    {
        id: 31,
        unit: 1,
        category: "SBTE Pattern Booster",
        type: "True/False",
        question: "True/False: Abstract Data Types (ADT) specify what operations are performed, not how they are implemented.",
        options: ["True", "False"],
        correct: 0,
        explanation: "True. An ADT defines the logical behavior and operations (interface) while hiding implementation details."
    },
    {
        id: 32,
        unit: 1,
        category: "SBTE Pattern Booster",
        type: "MCQ",
        question: "In the recurrence T(n) = T(n/3) + T(2n/3) + n, the time complexity obtained via recursion tree is ____.",
        options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
        correct: 1,
        explanation: "Each level of the recursion tree sums to cost n and the longest path has depth log_(3/2)(n), yielding O(n log n)."
    },
    {
        id: 33,
        unit: 1,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "Best-case time complexity of searching an element at index 0 in Linear Search is ____. (O(1) / O(n))",
        options: ["O(1)", "O(n)"],
        correct: 0,
        explanation: "When the target element is at the first position (index 0), Linear Search finds it in 1 comparison, which is O(1)."
    },
    {
        id: 34,
        unit: 1,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "Which part of space complexity includes dynamically allocated memory and recursion call stack? (Variable Part / Fixed Part)",
        options: ["Variable Part", "Fixed Part"],
        correct: 0,
        explanation: "Space complexity is split into Fixed Part (code, constants) and Variable Part (dynamic allocations and recursion stack dependent on input n)."
    },
    {
        id: 35,
        unit: 1,
        category: "SBTE Pattern Booster",
        type: "Odd-One-Out",
        question: "Odd One Out (Asymptotic Bounds):",
        options: ["Upper Bound", "Lower Bound", "Tight Bound", "Array Bound"],
        correct: 3,
        explanation: "Upper Bound (O), Lower Bound (Ω), and Tight Bound (Θ) are asymptotic complexity bounds; Array Bound refers to index limits."
    },
    {
        id: 36,
        unit: 1,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "Which complexity is generally considered more critical when optimizing real-time high-speed systems? (Time Complexity / Compile Time)",
        options: ["Time Complexity", "Compile Time"],
        correct: 0,
        explanation: "Time Complexity determines the runtime execution speed as input scales, which is critical in real-time systems."
    },

    // =========================================================================
    // UNIT 2: Linear Data Structures (Q37 - Q54)
    // =========================================================================
    {
        id: 37,
        unit: 2,
        category: "Examiner Predicted",
        type: "MCQ",
        question: "Which data structure works on the FIFO (First In, First Out) principle?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        correct: 1,
        explanation: "A Queue follows First In, First Out (FIFO), where the first element inserted is the first one removed."
    },
    {
        id: 38,
        unit: 2,
        category: "Examiner Predicted",
        type: "Fill-in-Blank",
        question: "Inserting a new element into a linked list will ____ the list. (grow / shrink)",
        options: ["grow", "shrink"],
        correct: 0,
        explanation: "Allocating and linking a new node dynamically increases the length of the linked list, causing it to grow."
    },
    {
        id: 39,
        unit: 2,
        category: "Examiner Predicted",
        type: "Fill-in-Blank",
        question: "In a circular linked list, the last node contains a reference to the ____ node. (First / NULL)",
        options: ["First", "NULL"],
        correct: 0,
        explanation: "In a circular linked list, the next pointer of the last node points back to the First (HEAD) node instead of NULL."
    },
    {
        id: 40,
        unit: 2,
        category: "Examiner Predicted",
        type: "Fill-in-Blank",
        question: "Trying to delete an element from an empty stack results in ____. (Overflow / Underflow)",
        options: ["Overflow", "Underflow"],
        correct: 1,
        explanation: "Attempting a Pop operation when TOP == -1 (empty stack) triggers Stack Underflow."
    },
    {
        id: 41,
        unit: 2,
        category: "Examiner Predicted",
        type: "Odd-One-Out",
        question: "Identify the odd one out:",
        options: ["Tree", "Graph", "Heap", "Queue"],
        correct: 3,
        explanation: "Queue is a Linear data structure, whereas Tree, Graph, and Heap are Non-Linear data structures."
    },
    {
        id: 42,
        unit: 2,
        category: "Examiner Predicted",
        type: "MCQ",
        question: "Which data structure is used to evaluate Postfix expressions and manage function calls?",
        options: ["Queue", "Stack", "Array", "Hash Table"],
        correct: 1,
        explanation: "Stacks are used for evaluating Postfix expressions, converting Infix to Postfix, and managing function call activation records."
    },
    {
        id: 43,
        unit: 2,
        category: "Examiner Predicted",
        type: "True/False",
        question: "True/False: In a Circular Queue, memory wastage is eliminated by connecting the rear end back to the front end.",
        options: ["True", "False"],
        correct: 0,
        explanation: "True. A Circular Queue reuses vacated front slots using modulo arithmetic: REAR = (REAR + 1) % MAX."
    },
    {
        id: 44,
        unit: 2,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "Inserting an element into a full stack causes a condition known as Stack ____. (Overflow / Underflow)",
        options: ["Overflow", "Underflow"],
        correct: 0,
        explanation: "When TOP == MAX - 1, no more elements can be pushed into a static stack, resulting in Stack Overflow."
    },
    {
        id: 45,
        unit: 2,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "In a Queue, insertion takes place at the ____ end and deletion takes place at the FRONT end. (REAR / TOP)",
        options: ["REAR", "TOP"],
        correct: 0,
        explanation: "In a Queue, elements are enqueued at the REAR (back) and dequeued from the FRONT."
    },
    {
        id: 46,
        unit: 2,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "The technical term for inserting an element into a Queue is ____. (Enqueue / Dequeue)",
        options: ["Enqueue", "Dequeue"],
        correct: 0,
        explanation: "Enqueue is the operation of inserting an item at the REAR of a queue; Dequeue removes an item from the FRONT."
    },
    {
        id: 47,
        unit: 2,
        category: "SBTE Pattern Booster",
        type: "MCQ",
        question: "How many bytes are allocated for `int x[100]` assuming a 4-byte integer compiler?",
        options: ["100 bytes", "200 bytes", "400 bytes", "800 bytes"],
        correct: 2,
        explanation: "Total Bytes = Number of elements × Size of int = 100 × 4 = 400 bytes."
    },
    {
        id: 48,
        unit: 2,
        category: "SBTE Pattern Booster",
        type: "MCQ",
        question: "The Postfix notation for the infix expression `A + B * C` is ____.",
        options: ["AB+C*", "ABC*+", "+A*BC", "ABC+*"],
        correct: 1,
        explanation: "Multiplication (*) has higher precedence than addition (+), so B * C becomes BC*, and A + (BC*) becomes ABC*+."
    },
    {
        id: 49,
        unit: 2,
        category: "SBTE Pattern Booster",
        type: "MCQ",
        question: "The Prefix notation for the infix expression `(A + B) * C` is ____.",
        options: ["*+ABC", "+*ABC", "AB+C*", "*AB+C"],
        correct: 0,
        explanation: "Parentheses are evaluated first: (A + B) becomes +AB, and (+AB) * C in prefix becomes *+ABC."
    },
    {
        id: 50,
        unit: 2,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "Which C standard library function is used to dynamically allocate memory for a linked list node at runtime? (`malloc()` / `scanf()`)",
        options: ["malloc()", "scanf()"],
        correct: 0,
        explanation: "malloc() from <stdlib.h> dynamically allocates a block of memory on the heap at runtime."
    },
    {
        id: 51,
        unit: 2,
        category: "SBTE Pattern Booster",
        type: "Match-the-Following",
        question: "Match the Stack/Queue operations: (a) Push, (b) Pop, (c) Enqueue, (d) Dequeue.",
        options: [
            "(a) Insert in Stack, (b) Delete from Stack, (c) Insert in Queue, (d) Delete from Queue",
            "(a) Delete from Stack, (b) Insert in Stack, (c) Delete from Queue, (d) Insert in Queue",
            "(a) Insert in Queue, (b) Delete from Queue, (c) Insert in Stack, (d) Delete from Stack",
            "(a) Insert in Stack, (b) Insert in Queue, (c) Delete from Stack, (d) Delete from Queue"
        ],
        correct: 0,
        explanation: "Push/Pop are insertion and deletion operations on a Stack; Enqueue/Dequeue are insertion and deletion operations on a Queue."
    },
    {
        id: 52,
        unit: 2,
        category: "SBTE Pattern Booster",
        type: "True/False",
        question: "True/False: Accessing the k-th element in a Singly Linked List takes O(1) random access time.",
        options: ["True", "False"],
        correct: 1,
        explanation: "False. Unlike arrays, linked lists do not support O(1) random access; reaching the k-th node requires O(n) sequential pointer traversal from HEAD."
    },
    {
        id: 53,
        unit: 2,
        category: "SBTE Pattern Booster",
        type: "MCQ",
        question: "In a Circular Queue of size MAX, the Queue Full condition is ____.",
        options: ["REAR == MAX - 1", "(REAR + 1) % MAX == FRONT", "FRONT == -1", "REAR == FRONT"],
        correct: 1,
        explanation: "In a Circular Queue, when the next modulo position after REAR equals FRONT, the queue is full: (REAR + 1) % MAX == FRONT."
    },
    {
        id: 54,
        unit: 2,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "Every string in C programming is terminated by a special ____ character. (`\\0` / `\\n`)",
        options: ["\\0 (Null Character)", "\\n (Newline)"],
        correct: 0,
        explanation: "C strings are character arrays terminated by the null character '\\0'."
    },

    // =========================================================================
    // UNIT 3: Non-Linear Data Structures (Q55 - Q72)
    // =========================================================================
    {
        id: 55,
        unit: 3,
        category: "Examiner Predicted",
        type: "Fill-in-Blank",
        question: "Consider a min heap, the minimum value will always be available at the ____ node of a tree. (Root / Leaf)",
        options: ["Root", "Leaf"],
        correct: 0,
        explanation: "In a Min-Heap, every parent key is less than or equal to its children, placing the smallest value at the Root node."
    },
    {
        id: 56,
        unit: 3,
        category: "Examiner Predicted",
        type: "MCQ",
        question: "Which traversal of a Binary Search Tree (BST) always outputs elements in sorted ascending order?",
        options: ["Pre-order", "Post-order", "In-order", "Level-order"],
        correct: 2,
        explanation: "In-order traversal visits Left -> Root -> Right, which visits BST keys in sorted ascending order."
    },
    {
        id: 57,
        unit: 3,
        category: "Examiner Predicted",
        type: "Fill-in-Blank",
        question: "Breadth-First Search (BFS) traversal of a graph uses which data structure internally? (Queue / Stack)",
        options: ["Queue", "Stack"],
        correct: 0,
        explanation: "BFS uses a FIFO Queue to visit nodes level by level, whereas DFS uses a LIFO Stack."
    },
    {
        id: 58,
        unit: 3,
        category: "Examiner Predicted",
        type: "Fill-in-Blank",
        question: "A node in a tree that has no children (degree equal to zero) is called a ____ node. (Root / Leaf)",
        options: ["Root", "Leaf"],
        correct: 1,
        explanation: "A node with zero children (degree 0) at the bottom of a tree is called a Leaf or Terminal node."
    },
    {
        id: 59,
        unit: 3,
        category: "Examiner Predicted",
        type: "MCQ",
        question: "A spanning tree of a connected graph with V vertices always has ____ edges.",
        options: ["V", "V - 1", "V + 1", "2V"],
        correct: 1,
        explanation: "A spanning tree connects all V vertices with no cycles using the minimum number of edges, which is always V - 1."
    },
    {
        id: 60,
        unit: 3,
        category: "Examiner Predicted",
        type: "Odd-One-Out",
        question: "Identify the odd one out (based on Graph Algorithms):",
        options: ["Prim's Algorithm", "Kruskal's Algorithm", "Dijkstra's Algorithm", "Binary Search"],
        correct: 3,
        explanation: "Binary Search is an array searching technique, whereas Prim's, Kruskal's, and Dijkstra's are Graph algorithms."
    },
    {
        id: 61,
        unit: 3,
        category: "Examiner Predicted",
        type: "Match-the-Following",
        question: "Match the Graph Concepts: (a) Prim's & Kruskal's, (b) Floyd-Warshall, (c) BFS, (d) Articulation Point.",
        options: [
            "(a) Finds MST, (b) All-pairs shortest path, (c) Uses Queue for level-order, (d) Vertex whose removal disconnects graph",
            "(a) All-pairs shortest path, (b) Finds MST, (c) Uses Stack, (d) Cycle detection",
            "(a) Finds MST, (b) Single-source shortest path, (c) Uses Stack, (d) Leaf node",
            "(a) Negative edge shortest path, (b) Finds MST, (c) Uses Queue, (d) Root node"
        ],
        correct: 0,
        explanation: "Prim's & Kruskal's compute Minimum Spanning Trees, Floyd-Warshall finds all-pairs shortest paths, BFS uses a Queue, and an Articulation Point disconnects a graph when removed."
    },
    {
        id: 62,
        unit: 3,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "The number of edges connected to a vertex in an undirected graph is called its ____. (Degree / Height)",
        options: ["Degree", "Height"],
        correct: 0,
        explanation: "The Degree of a vertex (node) is the number of edges incident to it."
    },
    {
        id: 63,
        unit: 3,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "In a directed graph, the number of edges coming into a vertex is called its ____. (In-degree / Out-degree)",
        options: ["In-degree", "Out-degree"],
        correct: 0,
        explanation: "Incoming directed edges count toward a vertex's In-degree, while outgoing edges count toward its Out-degree."
    },
    {
        id: 64,
        unit: 3,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "Which tree traversal visits nodes in the order: Root -> Left Subtree -> Right Subtree? (Pre-order / Post-order)",
        options: ["Pre-order", "Post-order"],
        correct: 0,
        explanation: "In Pre-order traversal, the Root is visited first (before the Left and Right subtrees)."
    },
    {
        id: 65,
        unit: 3,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "Which tree traversal visits nodes in the order: Left Subtree -> Right Subtree -> Root? (Post-order / In-order)",
        options: ["Post-order", "In-order"],
        correct: 0,
        explanation: "In Post-order traversal, the Root is visited last (after the Left and Right subtrees)."
    },
    {
        id: 66,
        unit: 3,
        category: "SBTE Pattern Booster",
        type: "MCQ",
        question: "In an Adjacency Matrix of a graph with V vertices, the space complexity is ____.",
        options: ["O(V)", "O(V + E)", "O(V^2)", "O(log V)"],
        correct: 2,
        explanation: "An Adjacency Matrix allocates a V × V 2D grid regardless of the number of edges, taking O(V^2) space."
    },
    {
        id: 67,
        unit: 3,
        category: "SBTE Pattern Booster",
        type: "True/False",
        question: "True/False: Dijkstra's algorithm is guaranteed to work accurately on graphs containing negative-weight cycles.",
        options: ["True", "False"],
        correct: 1,
        explanation: "False. Dijkstra's greedy relaxation assumes non-negative edge weights; Bellman-Ford is used for negative weights."
    },
    {
        id: 68,
        unit: 3,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "The process of rearranging elements of a binary tree to satisfy the heap property is called ____. (Heapify / Hashing)",
        options: ["Heapify", "Hashing"],
        correct: 0,
        explanation: "Heapify restores the Min-Heap or Max-Heap order property by sifting nodes up or down."
    },
    {
        id: 69,
        unit: 3,
        category: "SBTE Pattern Booster",
        type: "MCQ",
        question: "In an AVL (Height-Balanced) tree, the balance factor of every node must be in the set ____.",
        options: ["{-1, 0, +1}", "{0, 1, 2}", "{-2, 0, +2}", "{1, 2, 3}"],
        correct: 0,
        explanation: "An AVL tree maintains Balance Factor = Height(Left) - Height(Right) in {-1, 0, +1} for every node."
    },
    {
        id: 70,
        unit: 3,
        category: "SBTE Pattern Booster",
        type: "Odd-One-Out",
        question: "Odd One Out (Tree Traversals):",
        options: ["In-order", "Pre-order", "Post-order", "Bubble Sort"],
        correct: 3,
        explanation: "In-order, Pre-order, and Post-order are binary tree traversal methods, whereas Bubble Sort is an array sorting algorithm."
    },
    {
        id: 71,
        unit: 3,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "Which Minimum Spanning Tree algorithm sorts all edges by weight and adds them using Disjoint-Set cycle detection? (Kruskal's / Prim's)",
        options: ["Kruskal's", "Prim's"],
        correct: 0,
        explanation: "Kruskal's algorithm is an edge-based greedy MST algorithm that sorts all edges by weight in ascending order."
    },
    {
        id: 72,
        unit: 3,
        category: "SBTE Pattern Booster",
        type: "MCQ",
        question: "For a node at index `i` (0-based) in a Binary Heap array, its left child is located at index ____.",
        options: ["2i", "2i + 1", "2i + 2", "(i - 1) / 2"],
        correct: 1,
        explanation: "In a 0-indexed binary heap array, for parent index i, Left Child = 2i + 1, Right Child = 2i + 2, and Parent = (i - 1) / 2."
    },

    // =========================================================================
    // UNIT 4: Sorting, Searching & Hashing Techniques (Q73 - Q86)
    // =========================================================================
    {
        id: 73,
        unit: 4,
        category: "Examiner Predicted",
        type: "Fill-in-Blank",
        question: "In a Binary Search, searching an element in a sorted list of n elements takes O(....) time in the worst case.",
        options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
        correct: 1,
        explanation: "Binary Search divides the sorted search interval by 2 on every comparison, resulting in O(log n) worst-case time."
    },
    {
        id: 74,
        unit: 4,
        category: "Examiner Predicted",
        type: "True/False",
        question: "True/False: Binary search can be applied directly to an unsorted array without sorting it first.",
        options: ["True", "False"],
        correct: 1,
        explanation: "False. Binary search requires the input array to be sorted as a mandatory precondition."
    },
    {
        id: 75,
        unit: 4,
        category: "Examiner Predicted",
        type: "Fill-in-Blank",
        question: "The worst-case time complexity of Bubble Sort, Selection Sort, and Insertion Sort is ____.",
        options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
        correct: 2,
        explanation: "Bubble Sort, Selection Sort, and Insertion Sort use nested loops comparing elements, resulting in O(n^2) worst-case time."
    },
    {
        id: 76,
        unit: 4,
        category: "Examiner Predicted",
        type: "MCQ",
        question: "The average-case time complexity of search, insert, and delete in a Hash Table is:",
        options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
        correct: 2,
        explanation: "A good hash function maps keys directly to their bucket index in O(1) average constant time."
    },
    {
        id: 77,
        unit: 4,
        category: "Examiner Predicted",
        type: "Fill-in-Blank",
        question: "When two different keys in a Hash Table map to the same index, it is called a ____. (Collision / Recursion)",
        options: ["Collision", "Recursion"],
        correct: 0,
        explanation: "When h(k1) == h(k2) for distinct keys k1 and k2, a Hash Collision occurs."
    },
    {
        id: 78,
        unit: 4,
        category: "Examiner Predicted",
        type: "Odd-One-Out",
        question: "Identify the odd one out (Collision Resolution Techniques):",
        options: ["Direct Chaining", "Linear Probing", "Open Addressing", "Merge Sort"],
        correct: 3,
        explanation: "Merge Sort is a sorting algorithm, whereas Direct Chaining, Linear Probing, and Open Addressing are hash collision resolution techniques."
    },
    {
        id: 79,
        unit: 4,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "Which sorting algorithm has the minimum number of swaps (at most O(n) swaps) in the worst case? (Selection Sort / Bubble Sort)",
        options: ["Selection Sort", "Bubble Sort"],
        correct: 0,
        explanation: "Selection Sort performs at most 1 swap per pass (n - 1 swaps total = O(n)), whereas Bubble Sort can perform O(n^2) swaps."
    },
    {
        id: 80,
        unit: 4,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "Which sorting algorithm is fastest in practice for an array that is already sorted or nearly sorted, running in O(n) time? (Insertion Sort / Selection Sort)",
        options: ["Insertion Sort", "Selection Sort"],
        correct: 0,
        explanation: "Insertion Sort is adaptive and runs in O(n) time on already-sorted data, whereas Selection Sort always takes O(n^2)."
    },
    {
        id: 81,
        unit: 4,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "In Hash Tables, Direct Chaining resolves collisions by storing colliding elements in a ____ at each bucket. (Linked List / Stack)",
        options: ["Linked List", "Stack"],
        correct: 0,
        explanation: "Direct Chaining (Open Hashing) maintains a Linked List at each hash table slot to store all keys hashing to that index."
    },
    {
        id: 82,
        unit: 4,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "Linear Probing, Quadratic Probing, and Double Hashing are types of ____ collision resolution. (Open Addressing / Direct Chaining)",
        options: ["Open Addressing", "Direct Chaining"],
        correct: 0,
        explanation: "Open Addressing (Closed Hashing) probes for alternative empty slots within the same hash table array."
    },
    {
        id: 83,
        unit: 4,
        category: "SBTE Pattern Booster",
        type: "True/False",
        question: "True/False: Merge Sort is an in-place sorting algorithm that requires O(1) auxiliary space.",
        options: ["True", "False"],
        correct: 1,
        explanation: "False. Standard Merge Sort requires an auxiliary temporary array of size n to merge sorted halves, taking O(n) extra space."
    },
    {
        id: 84,
        unit: 4,
        category: "SBTE Pattern Booster",
        type: "Match-the-Following",
        question: "Match the Sorting Algorithms with their key mechanism: (a) Bubble Sort, (b) Selection Sort, (c) Quick Sort, (d) Merge Sort.",
        options: [
            "(a) Swaps adjacent elements, (b) Picks minimum element, (c) Uses a Pivot to partition, (d) Divides into equal halves and merges",
            "(a) Picks minimum element, (b) Swaps adjacent elements, (c) Divides into equal halves, (d) Uses a Pivot",
            "(a) Uses a Pivot, (b) Picks minimum, (c) Swaps adjacent, (d) Merges halves",
            "(a) Swaps adjacent elements, (b) Uses a Pivot, (c) Picks minimum element, (d) Merges halves"
        ],
        correct: 0,
        explanation: "Bubble sort swaps adjacent out-of-order elements, Selection sort picks the minimum, Quick sort partitions around a Pivot, and Merge sort halves and merges."
    },
    {
        id: 85,
        unit: 4,
        category: "SBTE Pattern Booster",
        type: "MCQ",
        question: "If the hash function is `h(k) = k mod 10`, what is the hash index for the key `k = 47`?",
        options: ["4", "7", "10", "47"],
        correct: 1,
        explanation: "Using the division method: h(47) = 47 mod 10 = 7 (remainder when 47 is divided by 10)."
    },
    {
        id: 86,
        unit: 4,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "Which searching method works on both sorted and unsorted arrays without any preprocessing? (Linear Search / Binary Search)",
        options: ["Linear Search", "Binary Search"],
        correct: 0,
        explanation: "Linear Search checks elements sequentially and works on any unsorted or sorted list."
    },

    // =========================================================================
    // UNIT 5: Algorithm Design Techniques (Q87 - Q100)
    // =========================================================================
    {
        id: 87,
        unit: 5,
        category: "Examiner Predicted",
        type: "Fill-in-Blank",
        question: "Huffman Coding is a classic application of the ____ approach. (Greedy / Dynamic)",
        options: ["Greedy", "Dynamic"],
        correct: 0,
        explanation: "Huffman Coding greedily combines the two lowest-frequency characters at each step."
    },
    {
        id: 88,
        unit: 5,
        category: "Examiner Predicted",
        type: "Fill-in-Blank",
        question: "Merge Sort and Quick Sort are based on the ____ design paradigm. (Divide and Conquer / Dynamic Programming)",
        options: ["Divide and Conquer", "Dynamic Programming"],
        correct: 0,
        explanation: "Both break the array into independent subarrays, sort them recursively, and combine."
    },
    {
        id: 89,
        unit: 5,
        category: "Examiner Predicted",
        type: "Fill-in-Blank",
        question: "Storing results of solved overlapping subproblems in a table to avoid recomputation in top-down DP is called ____. (Memoization / Heapify)",
        options: ["Memoization", "Heapify"],
        correct: 0,
        explanation: "Memoization is the top-down caching technique used in Dynamic Programming."
    },
    {
        id: 90,
        unit: 5,
        category: "Examiner Predicted",
        type: "Fill-in-Blank",
        question: "Longest Common Subsequence (LCS) and Matrix Chain Multiplication are solved using ____ Programming. (Greedy / Dynamic)",
        options: ["Greedy", "Dynamic"],
        correct: 1,
        explanation: "Both LCS and Matrix Chain Multiplication exhibit overlapping subproblems and are classic Dynamic Programming problems."
    },
    {
        id: 91,
        unit: 5,
        category: "Examiner Predicted",
        type: "Match-the-Following",
        question: "Match the problems with their algorithmic paradigm: (a) Huffman Coding, (b) 0/1 Knapsack, (c) Merge Sort, (d) Direct Chaining.",
        options: [
            "(a) Greedy Approach, (b) Dynamic Programming, (c) Divide and Conquer, (d) Hashing Collision Resolution",
            "(a) Dynamic Programming, (b) Greedy Approach, (c) Hashing, (d) Divide and Conquer",
            "(a) Divide and Conquer, (b) Dynamic Programming, (c) Greedy Approach, (d) Hashing",
            "(a) Greedy Approach, (b) Divide and Conquer, (c) Dynamic Programming, (d) Hashing"
        ],
        correct: 0,
        explanation: "Huffman Coding is Greedy, 0/1 Knapsack is Dynamic Programming, Merge Sort is Divide & Conquer, and Direct Chaining resolves Hash Collisions."
    },
    {
        id: 92,
        unit: 5,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "Bottom-up Dynamic Programming that fills a table iteratively without recursion is known as ____. (Tabulation / Backtracking)",
        options: ["Tabulation", "Backtracking"],
        correct: 0,
        explanation: "Bottom-up DP solves smaller subproblems first and fills an iterative table (Tabulation), whereas Top-down DP uses recursion with Memoization."
    },
    {
        id: 93,
        unit: 5,
        category: "SBTE Pattern Booster",
        type: "True/False",
        question: "True/False: Huffman coding generates prefix-free variable-length codes where frequent characters get shorter binary codes.",
        options: ["True", "False"],
        correct: 0,
        explanation: "True. In Huffman coding, no code is a prefix of another code, and high-frequency characters stay closer to the root."
    },
    {
        id: 94,
        unit: 5,
        category: "SBTE Pattern Booster",
        type: "MCQ",
        question: "Which two properties must a problem have to be solved using Dynamic Programming?",
        options: [
            "Overlapping Subproblems and Optimal Substructure",
            "LIFO and FIFO",
            "Hashing and Probing",
            "Disjoint Subproblems and Random Pivot"
        ],
        correct: 0,
        explanation: "Dynamic Programming applies when subproblems repeat (Overlapping Subproblems) and optimal sub-solutions build the global optimal solution (Optimal Substructure)."
    },
    {
        id: 95,
        unit: 5,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "In the 0/1 Knapsack problem, an item can either be ____ or left behind; fractional parts are not allowed. (Taken completely / Split in half)",
        options: ["Taken completely", "Split in half"],
        correct: 0,
        explanation: "0/1 means binary choice: either reject the item (0) or take the whole item (1)."
    },
    {
        id: 96,
        unit: 5,
        category: "SBTE Pattern Booster",
        type: "MCQ",
        question: "Finding the minimum and maximum element simultaneously using Divide and Conquer takes ____ time complexity.",
        options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
        correct: 2,
        explanation: "Finding min and max via Divide and Conquer inspects every element using ~3n/2 - 2 comparisons, which is O(n) linear time."
    },
    {
        id: 97,
        unit: 5,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "Which algorithm finds the shortest path in a directed graph with negative edge weights using Dynamic Programming? (Bellman-Ford / Prim's)",
        options: ["Bellman-Ford", "Prim's"],
        correct: 0,
        explanation: "Bellman-Ford relaxes all edges V - 1 times using Dynamic Programming and works with negative edge weights."
    },
    {
        id: 98,
        unit: 5,
        category: "SBTE Pattern Booster",
        type: "Odd-One-Out",
        question: "Odd One Out (Dynamic Programming Problems):",
        options: ["0/1 Knapsack", "Longest Common Subsequence", "Matrix Chain Multiplication", "Linear Search"],
        correct: 3,
        explanation: "0/1 Knapsack, LCS, and Matrix Chain Multiplication are standard Dynamic Programming problems in Unit 5; Linear Search is a simple sequential scan."
    },
    {
        id: 99,
        unit: 5,
        category: "SBTE Pattern Booster",
        type: "Fill-in-Blank",
        question: "In Huffman Coding, which data structure is used to repeatedly extract the two nodes with the lowest frequencies? (Min-Heap / Stack)",
        options: ["Min-Heap (Priority Queue)", "Stack"],
        correct: 0,
        explanation: "A Min-Heap (Priority Queue) extracts the minimum frequency node in O(log n) time."
    },
    {
        id: 100,
        unit: 5,
        category: "SBTE Pattern Booster",
        type: "True/False",
        question: "True/False: Divide and Conquer subproblems are independent, whereas Dynamic Programming subproblems overlap.",
        options: ["True", "False"],
        correct: 0,
        explanation: "True. Divide and Conquer splits a problem into disjoint independent subproblems, while Dynamic Programming solves overlapping subproblems once and stores them."
    }
];

// Application State

window.QUIZ_CONFIG = {
  code: 'T2418301',
  subject: 'Data Structures & Algorithms',
  mockMinutes: 15,
  marathonMinutes: 60,
  typeLabels: {
    'MCQ': '4-Option MCQ',
    'Fill-in-Blank': 'Fill-in-Blank (2-Choice / Open)',
    'True/False': 'True / False',
    'Odd-One-Out': 'Odd-One-Out',
    'Match-the-Following': 'Match-the-Following (4x4)'
  }
};
