/* Discrete Structures (T2418303) quiz logic and question data */
// Unit Metadata mapped strictly to T2418303 CO1-CO5
const UNITS = {
    CO1: { num: 1, code: "Unit 1", co: "CO1", name: "Logic & Proof Techniques", marks: 14 },
    CO2: { num: 2, code: "Unit 2", co: "CO2", name: "Set Theory & Relations", marks: 13 },
    CO3: { num: 3, code: "Unit 3", co: "CO3", name: "Combinatorics & Generating Functions", marks: 18 },
    CO4: { num: 4, code: "Unit 4", co: "CO4", name: "Graph Theory", marks: 16 },
    CO5: { num: 5, code: "Unit 5", co: "CO5", name: "Fuzzy Set Theory", marks: 9 }
};

// 100% Syllabus-Verified 50-Question Bank (30 Validated PYQs + 20 New OBE Sample MCQs)
// Zero Probability, Recurrence Relation, or Function questions remain.
const QUESTION_BANK = [
    // ================= UNIT 1: LOGIC & PROOF TECHNIQUES (CO1) =================
    // --- Verified PYQs (7) ---
    {
        id: 1,
        source: "PYQ",
        yearPaper: "2018301 • 2023 (Syllabus Verified)",
        unit: "CO1",
        unitTitle: "Logic & Proof Techniques",
        bl: "BL1",
        question: "In propositional logic, a statement that is either true or false, but not both, is called a:",
        options: ["Proposition", "Predicate", "Equivalence", "Quantifier"],
        correctIndex: 0,
        explanation: "By definition in Unit 1.1 (Propositional Logic), a proposition is a declarative sentence that has a definite truth value—either True (T) or False (F), but never both simultaneously."
    },
    {
        id: 2,
        source: "PYQ",
        yearPaper: "2018301 • 2023 (Syllabus Verified)",
        unit: "CO1",
        unitTitle: "Logic & Proof Techniques",
        bl: "BL1",
        question: "What is a predicate in logic?",
        options: [
            "A logical connective such as ∧ or ∨",
            "A symbolic representation of a constant number",
            "A statement that depends on a variable and becomes a proposition upon substitution",
            "A compound tautology"
        ],
        correctIndex: 2,
        explanation: "In Unit 1.2 (Predicate Logic), a predicate P(x) is a statement containing one or more variables (e.g., 'x > 5'). It has no truth value until specific values are assigned to the variables."
    },
    {
        id: 3,
        source: "PYQ",
        yearPaper: "T2418303 • 2024 Reg",
        unit: "CO1",
        unitTitle: "Logic & Proof Techniques",
        bl: "BL2",
        question: "The negation of the quantified statement \"For all positive integers x, we have x − 3 > 9\" is:",
        options: [
            "For all positive integers x, x − 3 < 9",
            "For all positive integers x, x − 3 = 9",
            "There exists a positive integer x such that x − 3 ≤ 9",
            "There exists a positive integer x such that x − 3 ≥ 9"
        ],
        correctIndex: 2,
        explanation: "By De Morgan's Law for quantifiers, ¬(∀x P(x)) ≡ ∃x ¬P(x). The negation of '>' is '≤', so '∀x (x − 3 > 9)' negates to '∃x (x − 3 ≤ 9)'."
    },
    {
        id: 4,
        source: "PYQ",
        yearPaper: "T2418303 • 2024 Reg",
        unit: "CO1",
        unitTitle: "Logic & Proof Techniques",
        bl: "BL1",
        question: "The contrapositive of the conditional statement \"A → B\" is:",
        options: ["B → A", "¬A → ¬B", "¬B → ¬A", "A → ¬B"],
        correctIndex: 2,
        explanation: "For an implication p → q, the converse is q → p, the inverse is ¬p → ¬q, and the contrapositive (which is logically equivalent to p → q) is ¬q → ¬p (or ¬B → ¬A)."
    },
    {
        id: 5,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Reg",
        unit: "CO1",
        unitTitle: "Logic & Proof Techniques",
        bl: "BL2",
        question: "Which of the following is logically equivalent to ¬(p ∧ q)?",
        options: ["¬p ∨ ¬q", "¬p ∧ ¬q", "¬p ∨ q", "p ∨ q"],
        correctIndex: 0,
        explanation: "According to De Morgan's Law in propositional logic, the negation of a conjunction is the disjunction of the negations: ¬(p ∧ q) ≡ ¬p ∨ ¬q."
    },
    {
        id: 6,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Reg",
        unit: "CO1",
        unitTitle: "Logic & Proof Techniques",
        bl: "BL1",
        question: "If p is True and q is False, the truth value of p ∧ q is:",
        options: ["True", "False", "Undetermined", "None of these"],
        correctIndex: 1,
        explanation: "The conjunction (AND) operator p ∧ q is True only when both p and q are True. Since q is False, p ∧ q evaluates to False."
    },
    {
        id: 7,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Supp",
        unit: "CO1",
        unitTitle: "Logic & Proof Techniques",
        bl: "BL1",
        question: "The negation of \"All integers are even\" is \"Some integers are odd.\" This statement is:",
        options: ["True", "False", "Partially True", "Cannot be determined"],
        correctIndex: 0,
        explanation: "True. Let E(x) be 'x is even'. ¬(∀x E(x)) ≡ ∃x ¬E(x). Since an integer that is not even is odd, 'There exists an integer that is odd' (Some integers are odd) is the exact logical negation."
    },
    {
        id: 8,
        source: "PYQ",
        yearPaper: "2018301 • 2025 Supp (Syllabus Verified)",
        unit: "CO1",
        unitTitle: "Logic & Proof Techniques",
        bl: "BL1",
        question: "A proposition that is always False regardless of the truth values of its component variables is called a:",
        options: ["Contingency", "Tautology", "Contradiction", "Equivalence"],
        correctIndex: 2,
        explanation: "A Contradiction always evaluates to False (e.g., p ∧ ¬p). A Tautology is always True, and a Contingency can be either True or False."
    },

    // --- New OBE Sample MCQs for CO1 (4) ---
    {
        id: 9,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO1",
        unitTitle: "Logic & Proof Techniques",
        bl: "BL2",
        question: "The conditional implication p → q is logically equivalent to which of the following compound propositions?",
        options: ["¬p ∨ q", "p ∨ ¬q", "¬p ∧ q", "p → ¬q"],
        correctIndex: 0,
        explanation: "By the conditional identity law, p → q is False only when p is True and q is False, which matches the exact truth table of ¬p ∨ q."
    },
    {
        id: 10,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO1",
        unitTitle: "Logic & Proof Techniques",
        bl: "BL3",
        question: "Which rule of inference is represented by the valid argument form: [(p → q) ∧ p] → q?",
        options: ["Modus Tollens", "Modus Ponens", "Hypothetical Syllogism", "Disjunctive Syllogism"],
        correctIndex: 1,
        explanation: "Modus Ponens (Law of Detachment) states that if 'p implies q' is true and 'p' is true, then 'q' must also be true."
    },
    {
        id: 11,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO1",
        unitTitle: "Logic & Proof Techniques",
        bl: "BL3",
        question: "What is the truth value of (p ∨ ¬q) → (p ∧ q) when p = False and q = False?",
        options: ["True", "False", "Contingent", "Undefined"],
        correctIndex: 1,
        explanation: "Substitute p = F, q = F: Antecedent (F ∨ ¬F) = (F ∨ T) = True. Consequent (F ∧ F) = False. Since True → False evaluates to False, the answer is False."
    },
    {
        id: 12,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO1",
        unitTitle: "Logic & Proof Techniques",
        bl: "BL2",
        question: "In Proof by Mathematical Induction, after establishing the base case P(1) is true, the inductive step requires proving:",
        options: [
            "P(k) is true for all integers k",
            "P(k + 1) is true unconditionally",
            "If P(k) is true, then P(k + 1) is true for any arbitrary integer k ≥ 1",
            "P(k − 1) implies P(k + 1)"
        ],
        correctIndex: 2,
        explanation: "Mathematical induction consists of two steps: (1) Base Case P(1), and (2) Inductive Step: proving the conditional statement ∀k ≥ 1 [P(k) → P(k + 1)]."
    },

    // ================= UNIT 2: SET THEORY & RELATIONS (CO2) =================
    // --- Verified PYQs (9) ---
    {
        id: 13,
        source: "PYQ",
        yearPaper: "2018301 • 2023 (Syllabus Verified)",
        unit: "CO2",
        unitTitle: "Set Theory & Relations",
        bl: "BL1",
        question: "The symmetric difference of sets A and B, denoted by A Δ B, includes:",
        options: [
            "Elements common to both A and B",
            "Elements in A or in B, but not in both: (A − B) ∪ (B − A)",
            "Elements in B only",
            "All elements in the universal set U"
        ],
        correctIndex: 1,
        explanation: "Symmetric difference A Δ B = (A − B) ∪ (B − A) = (A ∪ B) − (A ∩ B), containing elements belonging to either A or B exclusively."
    },
    {
        id: 14,
        source: "PYQ",
        yearPaper: "2018301 • 2023 (Syllabus Verified)",
        unit: "CO2",
        unitTitle: "Set Theory & Relations",
        bl: "BL1",
        question: "In set theory, the symbol ∪ represents:",
        options: ["Intersection", "Union", "Complementation", "Cartesian Product"],
        correctIndex: 1,
        explanation: "The symbol ∪ denotes Set Union (A ∪ B = {x | x ∈ A or x ∈ B}), while ∩ denotes Intersection."
    },
    {
        id: 15,
        source: "PYQ",
        yearPaper: "2018301 • 2023 (Syllabus Verified)",
        unit: "CO2",
        unitTitle: "Set Theory & Relations",
        bl: "BL1",
        question: "What is the result of the set operation A − B?",
        options: [
            "Elements common to both A and B",
            "Elements in A that are not in B",
            "Elements in B that are not in A",
            "All elements in A and B combined"
        ],
        correctIndex: 1,
        explanation: "Set difference A − B = {x | x ∈ A and x ∉ B}. It consists of elements belonging to A after removing any elements present in B."
    },
    {
        id: 16,
        source: "PYQ",
        yearPaper: "2018301 • 2023 (Syllabus Verified)",
        unit: "CO2",
        unitTitle: "Set Theory & Relations",
        bl: "BL1",
        question: "What is the power set P(S) of a set S?",
        options: [
            "The set of all elements in S",
            "The set of all subsets of S",
            "The set of S and its complement",
            "The Cartesian product S × S"
        ],
        correctIndex: 1,
        explanation: "The power set P(S) is the collection of all possible subsets of S, including the empty set ϕ and S itself."
    },
    {
        id: 17,
        source: "PYQ",
        yearPaper: "T2418303 • 2024 Reg",
        unit: "CO2",
        unitTitle: "Set Theory & Relations",
        bl: "BL1",
        question: "If A = {a, b, c}, then the number of elements in the power set P(A) is:",
        options: ["3", "5", "8", "9"],
        correctIndex: 2,
        explanation: "If a set has n elements, its power set has 2ⁿ elements. Here |A| = 3, so |P(A)| = 2³ = 8."
    },
    {
        id: 18,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Reg",
        unit: "CO2",
        unitTitle: "Set Theory & Relations",
        bl: "BL2",
        question: "If R = {(1, 2), (2, 3), (1, 3)} on the set A = {1, 2, 3}, then R is:",
        options: ["Reflexive", "Symmetric", "Transitive", "All of the above"],
        correctIndex: 2,
        explanation: "R is not reflexive (missing (1,1), (2,2), (3,3)) and not symmetric (missing (2,1)). However, since (1,2) ∈ R and (2,3) ∈ R implies (1,3) ∈ R, R is Transitive."
    },
    {
        id: 19,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Reg",
        unit: "CO2",
        unitTitle: "Set Theory & Relations",
        bl: "BL1",
        question: "If set A has 5 elements, then the number of elements in P(A) will be:",
        options: ["5", "10", "16", "32"],
        correctIndex: 3,
        explanation: "For |A| = 5, the cardinality of the power set is |P(A)| = 2⁵ = 32."
    },
    {
        id: 20,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Supp",
        unit: "CO2",
        unitTitle: "Set Theory & Relations",
        bl: "BL1",
        question: "The cardinality of the set {x : x is a vowel in MATHEMATICS} is:",
        options: ["3", "8", "11", "13"],
        correctIndex: 0,
        explanation: "The vowels in 'MATHEMATICS' are A, E, A, I. Since sets only contain distinct elements, the set is {A, E, I}, so its cardinality is 3."
    },
    {
        id: 21,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Supp",
        unit: "CO2",
        unitTitle: "Set Theory & Relations",
        bl: "BL2",
        question: "If U = {1, 2, 3, 4, 5, 6, 7}, A = {1, 2, 3, 4}, and B = {3, 4, 5}, then (A ∪ B)ᶜ is:",
        options: ["{1, 2, 3, 4, 5}", "{1, 2, 3, 4}", "{6, 7}", "{7}"],
        correctIndex: 2,
        explanation: "First find A ∪ B = {1, 2, 3, 4, 5}. The complement (A ∪ B)ᶜ = U − (A ∪ B) = {6, 7}."
    },
    {
        id: 22,
        source: "PYQ",
        yearPaper: "2018301 • 2025 Supp (Syllabus Verified)",
        unit: "CO2",
        unitTitle: "Set Theory & Relations",
        bl: "BL1",
        question: "The cardinality of the set A = {ϕ, {ϕ}} is:",
        options: ["0", "1", "2", "3"],
        correctIndex: 2,
        explanation: "Set A contains two distinct elements: the empty set ϕ and the singleton set {ϕ}. Therefore, |A| = 2."
    },

    // --- New OBE Sample MCQs for CO2 (4) ---
    {
        id: 23,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO2",
        unitTitle: "Set Theory & Relations",
        bl: "BL1",
        question: "A relation R on a non-empty set A is called an Equivalence Relation if and only if it is:",
        options: [
            "Reflexive, Antisymmetric, and Transitive",
            "Reflexive, Symmetric, and Transitive",
            "Irreflexive, Symmetric, and Transitive",
            "Reflexive and Symmetric only"
        ],
        correctIndex: 1,
        explanation: "In Unit 2.5, an equivalence relation must satisfy three properties: Reflexivity (aRa), Symmetry (aRb ⇒ bRa), and Transitivity (aRb ∧ bRc ⇒ aRc)."
    },
    {
        id: 24,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO2",
        unitTitle: "Set Theory & Relations",
        bl: "BL2",
        question: "According to De Morgan's Law in Set Theory, (A ∩ B)′ is equal to:",
        options: ["A′ ∩ B′", "A′ ∪ B′", "A − B", "(A ∪ B)′"],
        correctIndex: 1,
        explanation: "De Morgan's Laws state that the complement of an intersection is the union of complements: (A ∩ B)′ = A′ ∪ B′."
    },
    {
        id: 25,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO2",
        unitTitle: "Set Theory & Relations",
        bl: "BL3",
        question: "If n(A) = 25, n(B) = 35, and n(A ∪ B) = 50, what is the value of n(A ∩ B)?",
        options: ["10", "15", "20", "60"],
        correctIndex: 0,
        explanation: "By the Principle of Inclusion-Exclusion: n(A ∪ B) = n(A) + n(B) − n(A ∩ B) ⇒ 50 = 25 + 35 − n(A ∩ B) ⇒ n(A ∩ B) = 60 − 50 = 10."
    },
    {
        id: 26,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO2",
        unitTitle: "Set Theory & Relations",
        bl: "BL2",
        question: "For the relation R = {(1, 3), (2, 4), (3, 5)} from set A = {1, 2, 3, 4} to set B = {3, 4, 5, 6}, what is the Range of R?",
        options: ["{1, 2, 3}", "{3, 4, 5}", "{1, 2, 3, 4}", "{3, 4, 5, 6}"],
        correctIndex: 1,
        explanation: "The Domain of R is the set of first coordinates {1, 2, 3}, and the Range of R is the set of second coordinates {3, 4, 5}."
    },

    // ================= UNIT 3: COMBINATORICS & GENERATING FUNCTIONS (CO3) =================
    // --- Verified PYQs (11) ---
    {
        id: 27,
        source: "PYQ",
        yearPaper: "2018301 • 2023 (Syllabus Verified)",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL2",
        question: "How many distinct ways can you arrange the letters of the word \"BOOK\"?",
        options: ["24", "12", "6", "4"],
        correctIndex: 1,
        explanation: "'BOOK' has 4 letters where 'O' repeats twice. Number of distinct permutations = 4! / 2! = 24 / 2 = 12."
    },
    {
        id: 28,
        source: "PYQ",
        yearPaper: "2018301 • 2023 (Syllabus Verified)",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL1",
        question: "What is the value of 5! (5 factorial)?",
        options: ["120", "60", "720", "24"],
        correctIndex: 0,
        explanation: "5! = 5 × 4 × 3 × 2 × 1 = 120."
    },
    {
        id: 29,
        source: "PYQ",
        yearPaper: "2018301 • 2023 (Syllabus Verified)",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL1",
        question: "How many permutations of the first 4 natural numbers are there?",
        options: ["12", "4", "24", "16"],
        correctIndex: 2,
        explanation: "The number of permutations of n = 4 distinct objects is 4! = 4 × 3 × 2 × 1 = 24."
    },
    {
        id: 30,
        source: "PYQ",
        yearPaper: "2018301 • 2023 (Syllabus Verified)",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL2",
        question: "If you have 8 pigeonholes and 10 pigeons, at least how many pigeonholes will have more than one pigeon?",
        options: ["1", "2", "3", "8"],
        correctIndex: 0,
        explanation: "By the Pigeonhole Principle, when 10 pigeons are placed into 8 holes, at least ⌈10/8⌉ = 2 pigeons must occupy the same hole, guaranteeing at least 1 pigeonhole has more than one pigeon."
    },
    {
        id: 31,
        source: "PYQ",
        yearPaper: "2018301 • 2023 (Syllabus Verified)",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL2",
        question: "In how many ways can you choose 2 books from a shelf of 5 books?",
        options: ["5", "10", "15", "20"],
        correctIndex: 1,
        explanation: "Selecting 2 books out of 5 without regard to order is a combination: ⁵C₂ = 5! / (2! × 3!) = (5 × 4) / 2 = 10."
    },
    {
        id: 32,
        source: "PYQ",
        yearPaper: "T2418303 • 2024 Reg",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL1",
        question: "The value of ⁿCₙ₋ᵣ is equal to:",
        options: ["0", "ⁿCᵣ", "ⁿCᵣ₋₁", "ⁿCₙ"],
        correctIndex: 1,
        explanation: "By the symmetry identity of binomial coefficients: ⁿCₙ₋ᵣ = n! / [(n − r)! (n − (n − r))!] = n! / [(n − r)! r!] = ⁿCᵣ."
    },
    {
        id: 33,
        source: "PYQ",
        yearPaper: "T2418303 • 2024 Reg",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL2",
        question: "If you have 8 different types of fruits and 7 baskets, what is the minimum number of baskets that must contain more than one type of fruit?",
        options: ["0", "1", "2", "3"],
        correctIndex: 1,
        explanation: "By the Pigeonhole Principle (Unit 3.3), with 8 items (pigeons) and 7 baskets (pigeonholes), at least 1 basket must contain ≥ 2 types of fruit."
    },
    {
        id: 34,
        source: "PYQ",
        yearPaper: "T2418303 • 2024 Reg",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL2",
        question: "The number of terms in (x + y)ⁿ, where n is a positive integer, is:",
        options: ["n", "n + 1", "n − 1", "2n"],
        correctIndex: 1,
        explanation: "In the Binomial expansion (x + y)ⁿ = Σ ⁿCᵣ xⁿ⁻ʳ yʳ for r = 0, 1, ..., n, there are (n + 1) distinct terms."
    },
    {
        id: 35,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Reg",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL1",
        question: "If a person has 3 shirts and 4 pants, then the total number of outfit combinations is:",
        options: ["12", "7", "4", "10"],
        correctIndex: 0,
        explanation: "By the Fundamental Counting Principle (Product Rule, Unit 3.1), total combinations = 3 × 4 = 12."
    },
    {
        id: 36,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Reg",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL3",
        question: "The generating function of the sequence {1, 1, 1, 1, ...} is:",
        options: ["1 / (1 − x)", "1 / (1 + x)", "x / (1 + x)", "x / (1 − x)"],
        correctIndex: 0,
        explanation: "In Unit 3.5 (Generating Functions), G(x) = 1 + x + x² + x³ + ... is an infinite geometric series with first term 1 and ratio x, summing to 1 / (1 − x)."
    },
    {
        id: 37,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Supp",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL1",
        question: "If n! = 720, then the value of n is:",
        options: ["5", "6", "7", "8"],
        correctIndex: 1,
        explanation: "6! = 6 × 5 × 4 × 3 × 2 × 1 = 720. Therefore, n = 6."
    },
    {
        id: 38,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Supp",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL1",
        question: "The (r + 1)ᵗʰ term in the expansion of (a + b)ⁿ is:",
        options: [
            "ⁿCᵣ aⁿ⁻ʳ bʳ",
            "ⁿCᵣ aⁿ bʳ",
            "ⁿCᵣ aⁿ⁻ʳ⁺¹ bʳ⁺¹",
            "ⁿCᵣ₊₁ aⁿ⁻ʳ bʳ"
        ],
        correctIndex: 0,
        explanation: "By the Binomial Theorem (Unit 3.4), the general (r + 1)ᵗʰ term in (a + b)ⁿ is Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ."
    },
    {
        id: 39,
        source: "PYQ",
        yearPaper: "2018301 • 2025 Supp (Syllabus Verified)",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL1",
        question: "The value of ⁷P₃ is:",
        options: ["35", "210", "120", "42"],
        correctIndex: 1,
        explanation: "⁷P₃ = 7! / (7 − 3)! = 7! / 4! = 7 × 6 × 5 = 210."
    },

    // --- New OBE Sample MCQs for CO3 (4) ---
    {
        id: 40,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL3",
        question: "Find the term independent of x in the binomial expansion of (x + 1/x)⁶:",
        options: ["15", "20", "6", "12"],
        correctIndex: 1,
        explanation: "General term Tᵣ₊₁ = ⁶Cᵣ x⁶⁻ʳ (x⁻¹)ʳ = ⁶Cᵣ x⁶⁻²ʳ. Setting 6 − 2r = 0 gives r = 3. Thus T₄ = ⁶C₃ = (6 × 5 × 4) / (3 × 2 × 1) = 20."
    },
    {
        id: 41,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL3",
        question: "A drawer contains 11 pairs of socks (22 socks) of different colors. How many socks must you take out blindly to guarantee getting at least one matching pair?",
        options: ["2", "11", "12", "22"],
        correctIndex: 2,
        explanation: "There are k = 11 distinct colors (pigeonholes). By the Pigeonhole Principle, pulling k + 1 = 11 + 1 = 12 socks guarantees at least two share the same color."
    },
    {
        id: 42,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL2",
        question: "How many distinct permutations can be formed using all the letters of the word \"SUCCESS\"?",
        options: ["420", "840", "5040", "210"],
        correctIndex: 0,
        explanation: "'SUCCESS' has 7 letters: S appears 3 times, C appears 2 times, U appears 1 time, E appears 1 time. Distinct permutations = 7! / (3! × 2!) = 5040 / (6 × 2) = 420."
    },
    {
        id: 43,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO3",
        unitTitle: "Combinatorics & Generating Functions",
        bl: "BL3",
        question: "What is the coefficient of x³ in the generating function G(x) = (1 − x)⁻²?",
        options: ["2", "3", "4", "6"],
        correctIndex: 2,
        explanation: "Using the extended binomial series, (1 − x)⁻² = Σ (k + 1) xᵏ = 1 + 2x + 3x² + 4x³ + ... Thus, the coefficient of x³ (where k = 3) is 3 + 1 = 4."
    },

    // ================= UNIT 4: GRAPH THEORY (CO4) =================
    // --- Verified PYQs (8) ---
    {
        id: 44,
        source: "PYQ",
        yearPaper: "2018301 • 2023 (Syllabus Verified)",
        unit: "CO4",
        unitTitle: "Graph Theory",
        bl: "BL1",
        question: "What is a walk in a graph?",
        options: [
            "A sequence of vertices connected by edges",
            "A disconnected set of isolated nodes",
            "A single isolated node in the graph",
            "A spanning subgraph with no edges"
        ],
        correctIndex: 0,
        explanation: "In Unit 4.4 (Walks, Paths, Cycle), a walk in a graph G is a finite alternating sequence of vertices and edges beginning and ending with vertices."
    },
    {
        id: 45,
        source: "PYQ",
        yearPaper: "2018301 • 2023 (Syllabus Verified)",
        unit: "CO4",
        unitTitle: "Graph Theory",
        bl: "BL1",
        question: "What does it mean for a graph to be connected?",
        options: [
            "It has many disconnected components",
            "Every pair of vertices is connected by a path",
            "It has no vertices",
            "Every vertex has degree 1"
        ],
        correctIndex: 1,
        explanation: "In Unit 4.6 (Connectivity and Components), an undirected graph is connected if there is a path between every pair of distinct vertices."
    },
    {
        id: 46,
        source: "PYQ",
        yearPaper: "T2418303 • 2024 Reg",
        unit: "CO4",
        unitTitle: "Graph Theory",
        bl: "BL1",
        question: "A null graph has how many edges?",
        options: ["0", "1", "2", "n − 1"],
        correctIndex: 0,
        explanation: "A null graph (empty graph) is a graph whose edge set is empty (0 edges), containing only isolated vertices."
    },
    {
        id: 47,
        source: "PYQ",
        yearPaper: "T2418303 • 2024 Reg",
        unit: "CO4",
        unitTitle: "Graph Theory",
        bl: "BL1",
        question: "The maximum degree of any vertex in a simple graph with n vertices is:",
        options: ["2n − 1", "n + 1", "n − 1", "n"],
        correctIndex: 2,
        explanation: "In a simple graph (no self-loops or parallel edges), a vertex can be connected to at most all other (n − 1) vertices. Hence maximum degree is n − 1."
    },
    {
        id: 48,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Reg",
        unit: "CO4",
        unitTitle: "Graph Theory",
        bl: "BL2",
        question: "In a simple graph, the maximum number of edges with n vertices is:",
        options: ["n²", "n(n − 1) / 2", "n(n − 1)", "n(n + 1) / 2"],
        correctIndex: 1,
        explanation: "A complete simple graph Kₙ connects every pair of vertices, having ⁿC₂ = n(n − 1) / 2 edges."
    },
    {
        id: 49,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Reg",
        unit: "CO4",
        unitTitle: "Graph Theory",
        bl: "BL1",
        question: "A graph that contains at least one cycle is known as a:",
        options: ["Tree", "Acyclic Graph", "Cyclic Graph", "Null Graph"],
        correctIndex: 2,
        explanation: "A graph with at least one closed trail/cycle is called a Cyclic Graph, whereas a graph with no cycles is an Acyclic Graph."
    },
    {
        id: 50,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Supp",
        unit: "CO4",
        unitTitle: "Graph Theory",
        bl: "BL1",
        question: "The minimum number of edges in a connected graph with n vertices is:",
        options: ["n", "n − 1", "n + 1", "2n"],
        correctIndex: 1,
        explanation: "A minimally connected graph on n vertices is a tree, which always contains exactly (n − 1) edges."
    },
    {
        id: 51,
        source: "PYQ",
        yearPaper: "2018301 • 2025 Supp (Syllabus Verified)",
        unit: "CO4",
        unitTitle: "Graph Theory",
        bl: "BL1",
        question: "A graph in which every vertex has the same degree is called a:",
        options: ["Regular graph", "Irregular graph", "Null graph", "Directed graph"],
        correctIndex: 0,
        explanation: "In Unit 4.2, if deg(v) = k for every vertex v ∈ V, the graph is called a k-regular graph."
    },

    // --- New OBE Sample MCQs for CO4 (4) ---
    {
        id: 52,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO4",
        unitTitle: "Graph Theory",
        bl: "BL2",
        question: "A connected multigraph possesses an Euler circuit (closed Eulerian trail) if and only if:",
        options: [
            "Every vertex has an odd degree",
            "Every vertex has an even degree",
            "Exactly two vertices have odd degree",
            "The total number of edges is even"
        ],
        correctIndex: 1,
        explanation: "By Euler's Theorem (Unit 4.5), a connected graph has an Euler circuit if and only if every vertex has even degree (and an Euler path if at most 2 vertices have odd degree)."
    },
    {
        id: 53,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO4",
        unitTitle: "Graph Theory",
        bl: "BL3",
        question: "By the Handshaking Lemma, if a graph has 6 vertices each of degree 3, how many edges does the graph have?",
        options: ["18", "9", "12", "6"],
        correctIndex: 1,
        explanation: "Handshaking Lemma: Σ deg(v) = 2|E|. Sum of degrees = 6 × 3 = 18 = 2|E| ⇒ |E| = 18 / 2 = 9 edges."
    },
    {
        id: 54,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO4",
        unitTitle: "Graph Theory",
        bl: "BL2",
        question: "Which of the following is a necessary invariant condition for two graphs G₁ and G₂ to be isomorphic?",
        options: [
            "Same number of vertices, same number of edges, and identical degree sequences",
            "Both graphs must contain an Euler circuit",
            "Both graphs must be complete graphs",
            "Both graphs must have an odd number of vertices"
        ],
        correctIndex: 0,
        explanation: "In Unit 4.3 (Isomorphic Graphs), structural invariants preserved under graph isomorphism include vertex count |V|, edge count |E|, and identical degree sequences."
    },
    {
        id: 55,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO4",
        unitTitle: "Graph Theory",
        bl: "BL3",
        question: "How many edges are present in the complete graph K₅ (complete graph with 5 vertices)?",
        options: ["5", "10", "15", "20"],
        correctIndex: 1,
        explanation: "For a complete graph Kₙ, |E| = n(n − 1) / 2. Substituting n = 5 gives 5(5 − 1) / 2 = (5 × 4) / 2 = 10 edges."
    },

    // ================= UNIT 5: FUZZY SET THEORY (CO5) =================
    // --- Verified PYQs (3) ---
    {
        id: 56,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Reg",
        unit: "CO5",
        unitTitle: "Fuzzy Set Theory",
        bl: "BL1",
        question: "Which of the following is a common application of fuzzy set theory?",
        options: [
            "Traditional number theory",
            "Image processing",
            "Deterministic algorithms",
            "Linear programming"
        ],
        correctIndex: 1,
        explanation: "Fuzzy set theory models vagueness and imprecision, making it widely applied in Image Processing, AI decision-making, and automated control systems."
    },
    {
        id: 57,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Reg",
        unit: "CO5",
        unitTitle: "Fuzzy Set Theory",
        bl: "BL1",
        question: "Fuzzy union of two fuzzy sets A and B is obtained by:",
        options: [
            "Minimum of the membership values of A and B",
            "Maximum of the membership values of A and B",
            "Difference of the membership values of A and B",
            "Sum of the membership values of A and B"
        ],
        correctIndex: 1,
        explanation: "In Unit 5.3 (Fuzzy Set Theoretic Operations), Fuzzy Union is defined by the maximum operator: μ_{A∪B}(x) = max(μₐ(x), μ_B(x))."
    },
    {
        id: 58,
        source: "PYQ",
        yearPaper: "T2418303 • 2025 Supp",
        unit: "CO5",
        unitTitle: "Fuzzy Set Theory",
        bl: "BL1",
        question: "In fuzzy set theory, the membership grade of an element lies in which interval?",
        options: ["[0, 1]", "(0, 1)", "[0, 1)", "(0, 1]"],
        correctIndex: 0,
        explanation: "In Unit 5.2, unlike crisp sets where membership is strictly {0, 1}, fuzzy membership functions map elements to the closed interval [0, 1]."
    },

    // --- New OBE Sample MCQs for CO5 (4) ---
    {
        id: 59,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO5",
        unitTitle: "Fuzzy Set Theory",
        bl: "BL2",
        question: "The standard Fuzzy Intersection (A ∩ B) of two fuzzy sets A and B is defined by:",
        options: [
            "max(μₐ(x), μ_B(x))",
            "min(μₐ(x), μ_B(x))",
            "1 − μₐ(x)",
            "μₐ(x) + μ_B(x)"
        ],
        correctIndex: 1,
        explanation: "Standard Fuzzy Intersection takes the minimum degree of membership for each element: μ_{A∩B}(x) = min(μₐ(x), μ_B(x))."
    },
    {
        id: 60,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO5",
        unitTitle: "Fuzzy Set Theory",
        bl: "BL3",
        question: "Given a fuzzy set A = {(x₁, 0.6), (x₂, 0.7), (x₃, 0.3)}, what is the Fuzzy Complement Ā?",
        options: [
            "{(x₁, 0.6), (x₂, 0.7), (x₃, 0.3)}",
            "{(x₁, 0.4), (x₂, 0.3), (x₃, 0.7)}",
            "{(x₁, 0.0), (x₂, 0.0), (x₃, 0.0)}",
            "{(x₁, 0.3), (x₂, 0.7), (x₃, 0.6)}"
        ],
        correctIndex: 1,
        explanation: "Fuzzy Complement is defined as μ_Ā(x) = 1 − μₐ(x). Calculating each: 1 − 0.6 = 0.4, 1 − 0.7 = 0.3, and 1 − 0.3 = 0.7."
    },
    {
        id: 61,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO5",
        unitTitle: "Fuzzy Set Theory",
        bl: "BL3",
        question: "For the fuzzy set B = {(a, 0.9), (b, 0.4), (c, 0.5), (d, 0.2)}, what is the Height h(B) of fuzzy set B?",
        options: ["0.2", "0.5", "0.9", "2.0"],
        correctIndex: 2,
        explanation: "The height of a fuzzy set is the maximum membership grade among all its elements: max(0.9, 0.4, 0.5, 0.2) = 0.9."
    },
    {
        id: 62,
        source: "OBE",
        yearPaper: "OBE Sample",
        unit: "CO5",
        unitTitle: "Fuzzy Set Theory",
        bl: "BL2",
        question: "In Fuzzy Propositional Logic (Unit 5.4), if fuzzy proposition P has truth value T(P) = 0.7 and Q has truth value T(Q) = 0.4, what is the truth value of the fuzzy conjunction T(P ∧ Q)?",
        options: ["0.7", "0.4", "0.3", "1.0"],
        correctIndex: 1,
        explanation: "In standard fuzzy logic, the truth value of a conjunction P ∧ Q is min(T(P), T(Q)) = min(0.7, 0.4) = 0.4."
    }
];

// ---- Adapter: convert this bank to the shape the shared quiz engine expects ----
const UNIT_TITLES = {};
Object.values(UNITS).forEach(u => { UNIT_TITLES[u.num] = `Unit ${u.num} (${u.co}): ${u.name}`; });
const BLOOM_NAMES = { BL1: 'Remember', BL2: 'Understand', BL3: 'Apply' };
const ALL_QUESTIONS = QUESTION_BANK.map(q => ({
  id: q.id,
  category: q.source === 'PYQ' ? 'Verified PYQs' : 'OBE Samples',
  unit: UNITS[q.unit].num,
  type: 'MCQ',
  question: q.question,
  options: q.options,
  correct: q.correctIndex,
  explanation: q.explanation,
  tags: [`${q.bl}: ${BLOOM_NAMES[q.bl] || q.bl}`, q.yearPaper]
}));

window.QUIZ_CONFIG = { code: 'T2418303', subject: 'Discrete Structures', mockMinutes: 20, marathonMinutes: 30 };

// ---- Syllabus audit modal ----
function openPatternModal() { document.getElementById('patternModal').classList.remove('hidden'); }
function closePatternModal() { document.getElementById('patternModal').classList.add('hidden'); }
