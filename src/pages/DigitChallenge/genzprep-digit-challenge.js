
/**
 * GenZPrep — Digit Challenge Game Engine & Complete Question Bank (JavaScript ES6+)
 * Website: https://genzpreparation.com/
 *
 * Includes:
 * 1. Complete verified Question Bank (Easy, Medium, Hard across all 6 cognitive topics)
 * 2. Safe Shunting-Yard BODMAS / PEMDAS Evaluator (zero eval() usage)
 * 3. Unique-Digit Tray Validator & Live Conflict Checker
 * 4. Procedural Puzzle Generator (generates infinite verified puzzles per difficulty & topic)
 * 5. Complete Sprint Session Controller (6-min / custom timer, scoring, streak, Exam Mirror, analytics)
 * 6. Built-in Self-Mounting Interactive Preview UI (`mountDigitChallengePreview`)
 */

// ============================================================================
// 1. TOPICS & DIFFICULTY CONFIGURATION
// ============================================================================

export const DIGIT_CHALLENGE_TOPICS = Object.freeze({
  ADD_SUB: "Addition & Subtraction Balance",
  MUL_DIV: "Multiplication & Exact Division",
  BODMAS: "BODMAS Operator Precedence",
  PARENS: "Bracket & Grouping Logic",
  MULTI_STEP: "Multi-Operator Target Equations",
  DECOY: "High-Pressure Decoy Elimination"
});

export const DIFFICULTY_CONFIG = Object.freeze({
  easy: {
    id: "easy",
    label: "Easy",
    subtitle: "Warm-Up · 2 Blanks",
    tier: 1,
    parTimeMs: 18000,
    basePoints: 100,
    maxSpeedBonus: 30,
    wrongPenalty: 10
  },
  medium: {
    id: "medium",
    label: "Medium",
    subtitle: "Campus OA · 3 Blanks",
    tier: 2,
    parTimeMs: 25000,
    basePoints: 200,
    maxSpeedBonus: 50,
    wrongPenalty: 25
  },
  hard: {
    id: "hard",
    label: "Hard",
    subtitle: "Capgemini / Aon Sprint · 4 Blanks",
    tier: 3,
    parTimeMs: 35000,
    basePoints: 350,
    maxSpeedBonus: 80,
    wrongPenalty: 40
  }
});

const QUESTION_COUNTS = Object.freeze({ easy: 70, medium: 70, hard: 60 });
const TOTAL_QUESTION_COUNT = Object.values(QUESTION_COUNTS).reduce((sum, count) => sum + count, 0);

// ============================================================================
// 2. VERIFIED QUESTION BANK (EASY, MEDIUM, HARD × ALL TOPICS)
// ============================================================================

export const VERIFIED_QUESTION_BANK = [
  {
    "id": "dc_easy_01",
    "difficulty": "easy",
    "topic": "Addition & Subtraction Balance",
    "tokens": [
      null,
      "+",
      null,
      "=",
      15
    ],
    "tray": [
      4,
      6,
      9,
      2
    ],
    "target": 15,
    "hint": "Pick two digits from the tray whose sum equals 15.",
    "solution": [
      6,
      9
    ],
    "validSolutionsCount": 2
  },
  {
    "id": "dc_easy_02",
    "difficulty": "easy",
    "topic": "Addition & Subtraction Balance",
    "tokens": [
      null,
      "-",
      null,
      "+",
      5,
      "=",
      9
    ],
    "tray": [
      3,
      7,
      8,
      2
    ],
    "target": 9,
    "hint": "The first two blanks must differ by 4 so that 4 + 5 = 9.",
    "solution": [
      7,
      3
    ],
    "validSolutionsCount": 1
  },
  {
    "id": "dc_easy_03",
    "difficulty": "easy",
    "topic": "Multiplication & Exact Division",
    "tokens": [
      null,
      "*",
      null,
      "=",
      24
    ],
    "tray": [
      3,
      5,
      8,
      7
    ],
    "target": 24,
    "hint": "Find a factor pair of 24 in the digit tray.",
    "solution": [
      3,
      8
    ],
    "validSolutionsCount": 2
  },
  {
    "id": "dc_easy_04",
    "difficulty": "easy",
    "topic": "Multiplication & Exact Division",
    "tokens": [
      null,
      "/",
      null,
      "+",
      6,
      "=",
      9
    ],
    "tray": [
      2,
      4,
      9,
      3
    ],
    "target": 9,
    "hint": "The division term must equal 3 because 3 + 6 = 9.",
    "solution": [
      9,
      3
    ],
    "validSolutionsCount": 1
  },
  {
    "id": "dc_easy_05",
    "difficulty": "easy",
    "topic": "BODMAS Operator Precedence",
    "tokens": [
      4,
      "+",
      null,
      "*",
      null,
      "=",
      19
    ],
    "tray": [
      2,
      3,
      5,
      6
    ],
    "target": 19,
    "hint": "Multiply before adding: the product of the two blanks must be 15.",
    "solution": [
      3,
      5
    ],
    "validSolutionsCount": 2
  },
  {
    "id": "dc_easy_06",
    "difficulty": "easy",
    "topic": "Bracket & Grouping Logic",
    "tokens": [
      "(",
      null,
      "+",
      2,
      ")",
      "*",
      null,
      "=",
      28
    ],
    "tray": [
      4,
      5,
      6,
      3
    ],
    "target": 28,
    "hint": "Factor 28 as 7 \u00d7 4 by making the bracket equal 7.",
    "solution": [
      5,
      4
    ],
    "validSolutionsCount": 1
  },
  {
    "id": "dc_easy_07",
    "difficulty": "easy",
    "topic": "Multi-Operator Target Equations",
    "tokens": [
      null,
      "*",
      3,
      "-",
      null,
      "=",
      17
    ],
    "tray": [
      4,
      7,
      8,
      2
    ],
    "target": 17,
    "hint": "7 \u00d7 3 = 21, and subtracting 4 gives 17.",
    "solution": [
      7,
      4
    ],
    "validSolutionsCount": 2
  },
  {
    "id": "dc_easy_08",
    "difficulty": "easy",
    "topic": "High-Pressure Decoy Elimination",
    "tokens": [
      18,
      "/",
      null,
      "+",
      null,
      "=",
      11
    ],
    "tray": [
      2,
      3,
      5,
      9
    ],
    "target": 11,
    "hint": "Only 2, 3, and 9 divide 18 evenly\u2014pair the quotient with a remaining digit.",
    "solution": [
      3,
      5
    ],
    "validSolutionsCount": 1
  },
  {
    "id": "dc_med_01",
    "difficulty": "medium",
    "topic": "Addition & Subtraction Balance",
    "tokens": [
      null,
      "+",
      null,
      "-",
      null,
      "=",
      11
    ],
    "tray": [
      2,
      4,
      6,
      8,
      9
    ],
    "target": 11,
    "hint": "Pair two digits summing to 13 (4 + 9) and subtract 2 to get 11.",
    "solution": [
      4,
      9,
      2
    ],
    "validSolutionsCount": 6
  },
  {
    "id": "dc_med_02",
    "difficulty": "medium",
    "topic": "Multiplication & Exact Division",
    "tokens": [
      null,
      "*",
      null,
      "/",
      null,
      "=",
      12
    ],
    "tray": [
      2,
      3,
      4,
      6,
      9
    ],
    "target": 12,
    "hint": "Multiply 4 \u00d7 6 = 24, then divide by 2 to reach 12.",
    "solution": [
      4,
      6,
      2
    ],
    "validSolutionsCount": 4
  },
  {
    "id": "dc_med_03",
    "difficulty": "medium",
    "topic": "BODMAS Operator Precedence",
    "tokens": [
      null,
      "*",
      null,
      "-",
      null,
      "=",
      23
    ],
    "tray": [
      3,
      4,
      5,
      7,
      8
    ],
    "target": 23,
    "hint": "Evaluate multiplication first (4 \u00d7 7 = 28), then subtract 5.",
    "solution": [
      4,
      7,
      5
    ],
    "validSolutionsCount": 2
  },
  {
    "id": "dc_med_04",
    "difficulty": "medium",
    "topic": "BODMAS Operator Precedence",
    "tokens": [
      null,
      "+",
      null,
      "/",
      null,
      "=",
      11
    ],
    "tray": [
      2,
      4,
      7,
      8,
      9
    ],
    "target": 11,
    "hint": "Division executes before addition: 8 \u00f7 2 = 4, plus 7 = 11.",
    "solution": [
      7,
      8,
      2
    ],
    "validSolutionsCount": 3
  },
  {
    "id": "dc_med_05",
    "difficulty": "medium",
    "topic": "Bracket & Grouping Logic",
    "tokens": [
      "(",
      null,
      "-",
      null,
      ")",
      "*",
      null,
      "=",
      24
    ],
    "tray": [
      2,
      3,
      5,
      6,
      9
    ],
    "target": 24,
    "hint": "Make the parentheses equal 4 (9 \u2212 5) and multiply by 6.",
    "solution": [
      9,
      5,
      6
    ],
    "validSolutionsCount": 1
  },
  {
    "id": "dc_med_06",
    "difficulty": "medium",
    "topic": "Bracket & Grouping Logic",
    "tokens": [
      "(",
      null,
      "+",
      null,
      ")",
      "/",
      null,
      "=",
      5
    ],
    "tray": [
      2,
      3,
      6,
      7,
      8
    ],
    "target": 5,
    "hint": "Make the sum inside parentheses 10 (3 + 7) and divide by 2.",
    "solution": [
      3,
      7,
      2
    ],
    "validSolutionsCount": 4
  },
  {
    "id": "dc_med_07",
    "difficulty": "medium",
    "topic": "Multi-Operator Target Equations",
    "tokens": [
      null,
      "*",
      null,
      "+",
      null,
      "=",
      31
    ],
    "tray": [
      3,
      4,
      6,
      7,
      9
    ],
    "target": 31,
    "hint": "Compute 3 \u00d7 9 = 27 first, then add 4 to reach 31.",
    "solution": [
      3,
      9,
      4
    ],
    "validSolutionsCount": 6
  },
  {
    "id": "dc_med_08",
    "difficulty": "medium",
    "topic": "High-Pressure Decoy Elimination",
    "tokens": [
      36,
      "/",
      null,
      "+",
      null,
      "*",
      null,
      "=",
      24
    ],
    "tray": [
      2,
      3,
      4,
      5,
      9
    ],
    "target": 24,
    "hint": "Divide 36 \u00f7 4 = 9, and add 3 \u00d7 5 = 15 to get 24.",
    "solution": [
      4,
      3,
      5
    ],
    "validSolutionsCount": 4
  },
  {
    "id": "dc_hard_01",
    "difficulty": "hard",
    "topic": "BODMAS Operator Precedence",
    "tokens": [
      null,
      "*",
      null,
      "-",
      null,
      "/",
      null,
      "=",
      25
    ],
    "tray": [
      2,
      3,
      4,
      6,
      7,
      8
    ],
    "target": 25,
    "hint": "4 \u00d7 7 = 28 and 6 \u00f7 2 = 3; 28 \u2212 3 = 25.",
    "solution": [
      4,
      7,
      6,
      2
    ],
    "validSolutionsCount": 2
  },
  {
    "id": "dc_hard_02",
    "difficulty": "hard",
    "topic": "Bracket & Grouping Logic",
    "tokens": [
      "(",
      null,
      "+",
      null,
      ")",
      "*",
      "(",
      null,
      "-",
      null,
      ")",
      "=",
      27
    ],
    "tray": [
      2,
      3,
      4,
      5,
      7,
      8
    ],
    "target": 27,
    "hint": "Factor 27 as 9 \u00d7 3 using (2 + 7) \u00d7 (8 \u2212 5).",
    "solution": [
      2,
      7,
      8,
      5
    ],
    "validSolutionsCount": 2
  },
  {
    "id": "dc_hard_03",
    "difficulty": "hard",
    "topic": "Multiplication & Exact Division",
    "tokens": [
      "(",
      null,
      "*",
      null,
      ")",
      "/",
      null,
      "+",
      null,
      "=",
      17
    ],
    "tray": [
      2,
      3,
      4,
      6,
      8,
      9
    ],
    "target": 17,
    "hint": "Compute (3 \u00d7 6) \u00f7 2 = 9, then add 8 to get 17.",
    "solution": [
      3,
      6,
      2,
      8
    ],
    "validSolutionsCount": 4
  },
  {
    "id": "dc_hard_04",
    "difficulty": "hard",
    "topic": "Multi-Operator Target Equations",
    "tokens": [
      null,
      "*",
      null,
      "+",
      null,
      "*",
      null,
      "=",
      41
    ],
    "tray": [
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "target": 41,
    "hint": "Split 41 into 6 + 35 using (2 \u00d7 3) + (5 \u00d7 7).",
    "solution": [
      2,
      3,
      5,
      7
    ],
    "validSolutionsCount": 16
  },
  {
    "id": "dc_hard_05",
    "difficulty": "hard",
    "topic": "Addition & Subtraction Balance",
    "tokens": [
      null,
      "+",
      null,
      "-",
      null,
      "-",
      null,
      "=",
      4
    ],
    "tray": [
      1,
      3,
      5,
      7,
      8,
      9
    ],
    "target": 4,
    "hint": "Sum 3 + 7 = 10, then subtract 1 and 5 to leave 4.",
    "solution": [
      3,
      7,
      1,
      5
    ],
    "validSolutionsCount": 12
  },
  {
    "id": "dc_hard_06",
    "difficulty": "hard",
    "topic": "High-Pressure Decoy Elimination",
    "tokens": [
      "(",
      null,
      "*",
      null,
      "-",
      null,
      ")",
      "/",
      null,
      "=",
      7
    ],
    "tray": [
      2,
      3,
      4,
      5,
      6,
      8,
      9
    ],
    "target": 7,
    "hint": "Inside the brackets build 14 (3 \u00d7 6 \u2212 4), then divide by 2.",
    "solution": [
      3,
      6,
      4,
      2
    ],
    "validSolutionsCount": 10
  },
  {
    "id": "dc_hard_07",
    "difficulty": "hard",
    "topic": "BODMAS Operator Precedence",
    "tokens": [
      null,
      "+",
      null,
      "*",
      null,
      "-",
      null,
      "=",
      29
    ],
    "tray": [
      2,
      3,
      4,
      5,
      6,
      8,
      9
    ],
    "target": 29,
    "hint": "Multiply 4 \u00d7 8 = 32 first, then add 2 and subtract 5.",
    "solution": [
      2,
      4,
      8,
      5
    ],
    "validSolutionsCount": 22
  },
  {
    "id": "dc_hard_08",
    "difficulty": "hard",
    "topic": "Bracket & Grouping Logic",
    "tokens": [
      "(",
      null,
      "+",
      null,
      ")",
      "*",
      "(",
      null,
      "+",
      null,
      ")",
      "=",
      60
    ],
    "tray": [
      1,
      2,
      3,
      4,
      5,
      7,
      8
    ],
    "target": 60,
    "hint": "Factor 60 as 4 \u00d7 15 using (1 + 3) \u00d7 (7 + 8).",
    "solution": [
      1,
      3,
      7,
      8
    ],
    "validSolutionsCount": 56
  }
];

// ============================================================================
// 3. SAFE BODMAS / PEMDAS EVALUATOR (SHUNTING-YARD ALGORITHM)
// ============================================================================

const PRECEDENCE = Object.freeze({
  "+": 1,
  "-": 1,
  "*": 2,
  "/": 2
});

/**
 * Evaluates a flat list of arithmetic tokens (numbers, '+', '-', '*', '/', '(', ')')
 * strictly following BODMAS / PEMDAS rules without using eval().
 * Returns { ok: boolean, value?: number, error?: string }.
 */
export function evaluateBodmasTokens(lhsTokens) {
  const outputQueue = [];
  const opStack = [];

  for (const token of lhsTokens) {
    if (typeof token === "number" && Number.isFinite(token)) {
      outputQueue.push(token);
    } else if (token === "(") {
      opStack.push(token);
    } else if (token === ")") {
      let matched = false;
      while (opStack.length > 0) {
        const top = opStack.pop();
        if (top === "(") {
          matched = true;
          break;
        }
        outputQueue.push(top);
      }
      if (!matched) {
        return { ok: false, error: "Mismatched parentheses" };
      }
    } else if (token in PRECEDENCE) {
      while (
        opStack.length > 0 &&
        opStack[opStack.length - 1] in PRECEDENCE &&
        PRECEDENCE[opStack[opStack.length - 1]] >= PRECEDENCE[token]
      ) {
        outputQueue.push(opStack.pop());
      }
      opStack.push(token);
    } else {
      return { ok: false, error: `Invalid token: ${String(token)}` };
    }
  }

  while (opStack.length > 0) {
    const top = opStack.pop();
    if (top === "(" || top === ")") {
      return { ok: false, error: "Mismatched parentheses" };
    }
    outputQueue.push(top);
  }

  const evalStack = [];
  for (const item of outputQueue) {
    if (typeof item === "number") {
      evalStack.push(item);
    } else {
      if (evalStack.length < 2) {
        return { ok: false, error: "Malformed expression" };
      }
      const b = evalStack.pop();
      const a = evalStack.pop();
      switch (item) {
        case "+":
          evalStack.push(a + b);
          break;
        case "-":
          evalStack.push(a - b);
          break;
        case "*":
          evalStack.push(a * b);
          break;
        case "/":
          if (b === 0) return { ok: false, error: "Division by zero" };
          evalStack.push(a / b);
          break;
      }
    }
  }

  if (evalStack.length !== 1) {
    return { ok: false, error: "Incomplete expression" };
  }
  return { ok: true, value: evalStack[0] };
}

/**
 * Validates a candidate's placed digits against a puzzle's rules:
 * - All blanks must be filled
 * - Every placed digit must exist in the tray and obey tray multiplicity (each tile used once)
 * - Evaluated LHS must equal puzzle.target within floating-point epsilon
 */
export function validatePuzzleSubmission(puzzle, placedDigits) {
  const blankCount = puzzle.tokens.filter((t) => t === null).length;
  if (!Array.isArray(placedDigits) || placedDigits.length !== blankCount) {
    return { valid: false, reason: "INCOMPLETE", message: "Fill all blank slots before submitting." };
  }

  if (placedDigits.some((d) => d === null || d === undefined)) {
    return { valid: false, reason: "INCOMPLETE", message: "One or more blank slots are empty." };
  }

  // Verify each tray tile is used at most once
  const availableCounts = new Map();
  for (const d of puzzle.tray) {
    availableCounts.set(d, (availableCounts.get(d) || 0) + 1);
  }
  for (const d of placedDigits) {
    const count = availableCounts.get(d) || 0;
    if (count <= 0) {
      return {
        valid: false,
        reason: "DUPLICATE_OR_INVALID_TILE",
        message: `Digit ${d} is unavailable or used more than once.`
      };
    }
    availableCounts.set(d, count - 1);
  }

  // Build LHS tokens up to '='
  const lhsTokens = [];
  let slotIdx = 0;
  for (const token of puzzle.tokens) {
    if (token === "=") break;
    if (token === null) {
      lhsTokens.push(Number(placedDigits[slotIdx++]));
    } else {
      lhsTokens.push(token);
    }
  }

  const evalRes = evaluateBodmasTokens(lhsTokens);
  if (!evalRes.ok) {
    return { valid: false, reason: "EVAL_ERROR", message: evalRes.error };
  }

  const isMatch = Math.abs(evalRes.value - puzzle.target) < 1e-9;
  return {
    valid: isMatch,
    reason: isMatch ? "CORRECT" : "WRONG_VALUE",
    evaluatedValue: evalRes.value,
    target: puzzle.target,
    message: isMatch
      ? `Correct! Expression equals ${puzzle.target}.`
      : `Your expression evaluates to ${Number(evalRes.value.toFixed(2))}, expected ${puzzle.target}.`
  };
}

// ============================================================================
// 4. PROCEDURAL PUZZLE GENERATOR (INFINITE PRACTICE MODE)
// ============================================================================

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistinctDigits(count, min = 1, max = 9) {
  const pool = [];
  for (let d = min; d <= max; d++) pool.push(d);
  return shuffleArray(pool).slice(0, count);
}

/**
 * Generates a fresh, mathematically verified Digit Challenge puzzle on demand.
 * Guarantees integer target and non-repeating tray digits.
 */
export function generateProceduralPuzzle(difficulty = "medium", topic = null) {
  const chosenTopic =
    topic ||
    Object.values(DIGIT_CHALLENGE_TOPICS)[
      Math.floor(Math.random() * Object.values(DIGIT_CHALLENGE_TOPICS).length)
    ];

  for (let attempt = 0; attempt < 50; attempt++) {
    if (difficulty === "easy") {
      const [a, b, d1, d2] = pickDistinctDigits(4, 2, 9);
      const templates = [
        { tokens: [null, "+", null, "=", a + b], sol: [a, b], hint: "Find two digits that sum to the target." },
        { tokens: [null, "*", null, "=", a * b], sol: [a, b], hint: "Look for a factor pair of the target." },
        { tokens: [a * b, "/", null, "+", null, "=", b + d1], sol: [a, d1], hint: "Divide first, then add the second digit." },
        { tokens: ["(", null, "+", 2, ")", "*", null, "=", (a + 2) * b], sol: [a, b], hint: "Solve inside the brackets first." }
      ];
      const pick = templates[Math.floor(Math.random() * templates.length)];
      const lhs = [];
      let si = 0;
      for (const t of pick.tokens) {
        if (t === "=") break;
        lhs.push(t === null ? pick.sol[si++] : t);
      }
      const res = evaluateBodmasTokens(lhs);
      const target = pick.tokens[pick.tokens.length - 1];
      if (res.ok && res.value === target && Number.isInteger(target) && target > 0) {
        return {
          id: `gen_easy_${Date.now()}_${attempt}`,
          difficulty: "easy",
          topic: chosenTopic,
          tokens: pick.tokens,
          tray: shuffleArray([a, b, d1, d2]),
          target,
          solution: pick.sol,
          hint: pick.hint
        };
      }
    } else if (difficulty === "medium") {
      const [a, b, c, d1, d2] = pickDistinctDigits(5, 2, 9);
      const templates = [
        { tokens: [null, "*", null, "-", null, "=", a * b - c], sol: [a, b, c], hint: "Multiply the first two blanks, then subtract the third." },
        { tokens: ["(", null, "+", null, ")", "*", null, "=", (a + b) * c], sol: [a, b, c], hint: "Add inside parentheses first, then multiply." },
        { tokens: [null, "+", null, "*", null, "=", a + b * c], sol: [a, b, c], hint: "BODMAS: multiply the last two blanks before adding the first." }
      ];
      const pick = templates[Math.floor(Math.random() * templates.length)];
      const target = pick.tokens[pick.tokens.length - 1];
      if (Number.isInteger(target) && target > 1) {
        return {
          id: `gen_med_${Date.now()}_${attempt}`,
          difficulty: "medium",
          topic: chosenTopic,
          tokens: pick.tokens,
          tray: shuffleArray([a, b, c, d1, d2]),
          target,
          solution: pick.sol,
          hint: pick.hint
        };
      }
    } else {
      const [a, b, c, d, d1, d2] = pickDistinctDigits(6, 2, 9);
      const templates = [
        {
          tokens: [null, "*", null, "+", null, "*", null, "=", a * b + c * d],
          sol: [a, b, c, d],
          hint: "Split the target into two products added together."
        },
        {
          tokens: ["(", null, "+", null, ")", "*", "(", null, "-", null, ")", "=", (a + b) * (c - d)],
          sol: [a, b, c, d],
          hint: "Factor the target into (sum) × (difference)."
        }
      ];
      const pick = templates[Math.floor(Math.random() * templates.length)];
      const target = pick.tokens[pick.tokens.length - 1];
      if (Number.isInteger(target) && target > 4) {
        return {
          id: `gen_hard_${Date.now()}_${attempt}`,
          difficulty: "hard",
          topic: chosenTopic,
          tokens: pick.tokens,
          tray: shuffleArray([a, b, c, d, d1, d2]),
          target,
          solution: pick.sol,
          hint: pick.hint
        };
      }
    }
  }

  // Fallback to verified bank
  const pool = VERIFIED_QUESTION_BANK.filter((q) => q.difficulty === difficulty);
  return pool[Math.floor(Math.random() * pool.length)];
}

// ============================================================================
// 5. HEADLESS GAME ENGINE & SPRINT STATE CONTROLLER
// ============================================================================

export class DigitChallengeEngine {
  constructor(options = {}) {
    this.durationMs = options.durationMs ?? 360000; // Default 6 minutes
    this.difficulty = options.difficulty ?? "all"; // 'easy' | 'medium' | 'hard' | 'all'
    this.topic = options.topic ?? "all";
    this.examMirror = Boolean(options.examMirror);
    this.onStateChange = typeof options.onStateChange === "function" ? options.onStateChange : () => {};

    this.timerInterval = null;
    this.reset();
  }

  _buildDeck() {
    const difficulties =
      this.difficulty === "all" ? ["easy", "medium", "hard"] : [this.difficulty];

    return difficulties.flatMap((difficulty) => {
      const questionCount =
        this.difficulty === "all" ? QUESTION_COUNTS[difficulty] : TOTAL_QUESTION_COUNT;
      const questions = [];
      const seen = new Set();
      let duplicateAttempts = 0;

      while (questions.length < questionCount) {
        const puzzle = generateProceduralPuzzle(
          difficulty,
          this.topic === "all" ? null : this.topic
        );
        const signature = JSON.stringify([
          puzzle.tokens,
          puzzle.target,
          [...puzzle.tray].sort((a, b) => a - b)
        ]);

        if (!seen.has(signature) || duplicateAttempts >= questionCount * 10) {
          seen.add(signature);
          questions.push({
            ...puzzle,
            id: `${difficulty}_${questions.length}_${puzzle.id}`
          });
          duplicateAttempts = 0;
        } else {
          duplicateAttempts += 1;
        }
      }

      return shuffleArray(questions);
    });
  }

  reset() {
    this.stopTimer();
    const deck = this._buildDeck();
    this.state = {
      phase: "IDLE", // IDLE | RUNNING | SUMMARY
      difficulty: this.difficulty,
      topic: this.topic,
      examMirror: this.examMirror,
      durationMs: this.durationMs,
      remainingMs: this.durationMs,
      deadlineMs: null,
      puzzleStartedAtMs: null,
      deck,
      currentIndex: 0,
      slots: [],
      score: 0,
      streak: 0,
      bestStreak: 0,
      solvedCount: 0,
      wrongAttempts: 0,
      lastFeedback: null,
      history: []
    };
    this._initSlotsForCurrent();
    this._emit();
  }

  _initSlotsForCurrent() {
    const current = this.getCurrentPuzzle();
    const blanks = current ? current.tokens.filter((t) => t === null).length : 0;
    this.state.slots = Array(blanks).fill(null);
  }

  getCurrentPuzzle() {
    return this.state.deck[this.state.currentIndex] || null;
  }

  start() {
    if (this.state.phase === "SUMMARY") this.reset();
    const now = Date.now();
    this.state.phase = "RUNNING";
    this.state.deadlineMs = now + this.state.durationMs;
    this.state.remainingMs = this.state.durationMs;
    this.state.puzzleStartedAtMs = now;
    this.state.lastFeedback = null;
    this._initSlotsForCurrent();
    this._startTimer();
    this._emit();
  }

  _startTimer() {
    this.stopTimer();
    this.timerInterval = setInterval(() => {
      if (this.state.phase !== "RUNNING") return;
      const left = Math.max(0, this.state.deadlineMs - Date.now());
      this.state.remainingMs = left;
      if (left <= 0) {
        this.finish();
      } else {
        this._emit();
      }
    }, 250);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  /**
   * Places a tray digit into the next open blank (or a specific slotIndex).
   * Enforces unique-tile usage from the tray.
   */
  placeDigit(digit, targetSlotIndex = null) {
    if (this.state.phase !== "RUNNING") return;
    const puzzle = this.getCurrentPuzzle();
    if (!puzzle) return;

    // Count how many times digit exists in tray vs currently placed
    const trayCount = puzzle.tray.filter((d) => d === digit).length;
    const usedCount = this.state.slots.filter((d) => d === digit).length;
    if (usedCount >= trayCount) return;

    const idx =
      targetSlotIndex !== null
        ? targetSlotIndex
        : this.state.slots.findIndex((val) => val === null);

    if (idx >= 0 && idx < this.state.slots.length) {
      this.state.slots[idx] = digit;
      this.state.lastFeedback = null;
      this._emit();
    }
  }

  clearSlot(slotIndex) {
    if (this.state.phase !== "RUNNING") return;
    if (slotIndex >= 0 && slotIndex < this.state.slots.length) {
      this.state.slots[slotIndex] = null;
      this.state.lastFeedback = null;
      this._emit();
    }
  }

  clearAllSlots() {
    if (this.state.phase !== "RUNNING") return;
    this.state.slots = this.state.slots.map(() => null);
    this.state.lastFeedback = null;
    this._emit();
  }

  submit() {
    if (this.state.phase !== "RUNNING") return { ok: false };
    const puzzle = this.getCurrentPuzzle();
    if (!puzzle) return { ok: false };

    const result = validatePuzzleSubmission(puzzle, this.state.slots);
    if (result.reason === "INCOMPLETE") {
      this.state.lastFeedback = { type: "warn", text: result.message };
      this._emit();
      return result;
    }

    const now = Date.now();
    const solveMs = Math.max(1, now - (this.state.puzzleStartedAtMs || now));
    const cfg = DIFFICULTY_CONFIG[puzzle.difficulty] || DIFFICULTY_CONFIG.easy;

    if (result.valid) {
      const speedRatio = Math.max(0, 1 - solveMs / cfg.parTimeMs);
      const speedBonus = Math.round(cfg.maxSpeedBonus * speedRatio);
      const streakMultiplier = 1 + Math.min(0.4, this.state.streak * 0.1);
      const earned = Math.round((cfg.basePoints + speedBonus) * streakMultiplier);

      this.state.score += earned;
      this.state.streak += 1;
      this.state.bestStreak = Math.max(this.state.bestStreak, this.state.streak);
      this.state.solvedCount += 1;
      this.state.lastFeedback = {
        type: "success",
        text: `Solved! +${earned} pts (${(solveMs / 1000).toFixed(1)}s)`
      };
      this.state.history.push({
        puzzleId: puzzle.id,
        difficulty: puzzle.difficulty,
        topic: puzzle.topic,
        isCorrect: true,
        solveMs,
        points: earned,
        submitted: [...this.state.slots]
      });

      this._advancePuzzle(now);
    } else {
      this.state.streak = 0;
      this.state.wrongAttempts += 1;
      this.state.score = Math.max(0, this.state.score - cfg.wrongPenalty);
      this.state.lastFeedback = {
        type: "error",
        text: this.state.examMirror
          ? "Incorrect equation. Try again or skip."
          : `${result.message} (-${cfg.wrongPenalty} pts)`
      };
      this.state.history.push({
        puzzleId: puzzle.id,
        difficulty: puzzle.difficulty,
        topic: puzzle.topic,
        isCorrect: false,
        solveMs,
        points: -cfg.wrongPenalty,
        submitted: [...this.state.slots]
      });
      this._emit();
    }

    return result;
  }

  skip() {
    if (this.state.phase !== "RUNNING") return;
    const puzzle = this.getCurrentPuzzle();
    const now = Date.now();
    if (puzzle) {
      this.state.streak = 0;
      this.state.history.push({
        puzzleId: puzzle.id,
        difficulty: puzzle.difficulty,
        topic: puzzle.topic,
        isCorrect: false,
        skipped: true,
        solveMs: now - (this.state.puzzleStartedAtMs || now),
        points: 0,
        submitted: [...this.state.slots]
      });
    }
    this._advancePuzzle(now);
  }

  _advancePuzzle(now) {
    if (this.state.currentIndex + 1 < this.state.deck.length) {
      this.state.currentIndex += 1;
      this.state.puzzleStartedAtMs = now;
      this._initSlotsForCurrent();
      this._emit();
    } else {
      this.finish();
    }
  }

  finish() {
    this.stopTimer();
    this.state.phase = "SUMMARY";
    this._emit();
  }

  getSummary() {
    const totalAttempts = this.state.solvedCount + this.state.wrongAttempts;
    const accuracy = totalAttempts > 0 ? Math.round((this.state.solvedCount / totalAttempts) * 100) : 0;
    const solvedRecords = this.state.history.filter((h) => h.isCorrect);
    const avgSolveSec =
      solvedRecords.length > 0
        ? Number((solvedRecords.reduce((acc, r) => acc + r.solveMs, 0) / solvedRecords.length / 1000).toFixed(2))
        : 0;

    return {
      score: this.state.score,
      solved: this.state.solvedCount,
      totalQuestions: this.state.deck.length,
      wrongAttempts: this.state.wrongAttempts,
      accuracyPercent: accuracy,
      bestStreak: this.state.bestStreak,
      avgSolveSec,
      history: this.state.history
    };
  }

  _emit() {
    this.onStateChange({
      ...this.state,
      currentPuzzle: this.getCurrentPuzzle(),
      summary: this.getSummary()
    });
  }
}

// ============================================================================
// 6. SELF-CONTAINED BROWSER PREVIEW MOUNT HELPER
// ============================================================================

export function mountDigitChallengePreview(containerOrSelector) {
  if (typeof document === "undefined") {
    throw new Error("mountDigitChallengePreview requires a browser DOM environment.");
  }
  const root =
    typeof containerOrSelector === "string"
      ? document.querySelector(containerOrSelector)
      : containerOrSelector;

  if (!root) throw new Error("Target preview container not found.");

  const engine = new DigitChallengeEngine({
    difficulty: "all",
    topic: "all",
    durationMs: 360000,
    onStateChange: render
  });

  function formatTime(ms) {
    const totalSec = Math.ceil(ms / 1000);
    const m = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const s = String(totalSec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function render(st) {
    const p = st.currentPuzzle;
    root.innerHTML = `
      <div style="font-family:Inter,system-ui,sans-serif;max-width:760px;margin:0 auto;background:#0f172a;color:#f8fafc;border-radius:16px;padding:24px;border:1px solid #1e293b;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
          <div>
            <span style="font-size:12px;font-weight:700;color:#38bdf8;letter-spacing:.08em;text-transform:uppercase;">GenZPrep Cognitive Lab</span>
            <h2 style="margin:4px 0 0;font-size:22px;">Digit Challenge (Easy · Medium · Hard)</h2>
          </div>
          <div style="display:flex;gap:12px;align-items:center;">
            <span style="background:#1e293b;padding:8px 14px;border-radius:10px;font-weight:700;">⏱ ${formatTime(st.remainingMs)}</span>
            <span style="background:#1e293b;padding:8px 14px;border-radius:10px;font-weight:700;color:#4ade80;">★ ${st.score} pts</span>
          </div>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px;">
          <select data-filter="difficulty" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;padding:8px 12px;border-radius:8px;">
            <option value="all" ${st.difficulty === "all" ? "selected" : ""}>All Levels (200 Qs)</option>
            <option value="easy" ${st.difficulty === "easy" ? "selected" : ""}>Easy (200 Qs)</option>
            <option value="medium" ${st.difficulty === "medium" ? "selected" : ""}>Medium (200 Qs)</option>
            <option value="hard" ${st.difficulty === "hard" ? "selected" : ""}>Hard (200 Qs)</option>
          </select>
          <select data-filter="topic" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;padding:8px 12px;border-radius:8px;">
            <option value="all" ${st.topic === "all" ? "selected" : ""}>All 6 Topics</option>
            ${Object.values(DIGIT_CHALLENGE_TOPICS)
              .map((t) => `<option value="${t}" ${st.topic === t ? "selected" : ""}>${t}</option>`)
              .join("")}
          </select>
          ${
            st.phase === "IDLE"
              ? `<button data-action="start" style="background:#2563eb;color:#fff;border:none;padding:8px 18px;border-radius:8px;font-weight:700;cursor:pointer;">Start Sprint</button>`
              : `<button data-action="reset" style="background:#334155;color:#fff;border:none;padding:8px 14px;border-radius:8px;cursor:pointer;">Reset</button>`
          }
        </div>

        ${
          st.phase === "SUMMARY"
            ? `<div style="background:#1e293b;padding:20px;border-radius:12px;">
                <h3 style="margin-top:0;">Sprint Scorecard</h3>
                <p>Score: <strong>${st.summary.score}</strong> · Solved: <strong>${st.summary.solved}/${st.summary.totalQuestions}</strong> · Accuracy: <strong>${st.summary.accuracyPercent}%</strong> · Avg Time: <strong>${st.summary.avgSolveSec}s</strong></p>
                <button data-action="start" style="background:#22c55e;color:#052e16;border:none;padding:10px 18px;border-radius:8px;font-weight:700;cursor:pointer;">Play Again</button>
              </div>`
            : p
            ? `<div style="background:#1e293b;padding:20px;border-radius:12px;">
                <div style="display:flex;justify-content:space-between;font-size:13px;color:#94a3b8;margin-bottom:14px;">
                  <span>Q${st.currentIndex + 1}/${st.deck.length} · Level ${DIFFICULTY_CONFIG[p.difficulty].tier}: <strong style="color:#e2e8f0;text-transform:uppercase;">${p.difficulty}</strong> · ${p.topic}</span>
                  <span>Streak: 🔥 ${st.streak}</span>
                </div>

                <div style="display:flex;justify-content:center;align-items:center;gap:10px;flex-wrap:wrap;margin:20px 0;font-size:24px;font-weight:700;">
                  ${(() => {
                    let si = 0;
                    return p.tokens
                      .map((tok) => {
                        if (tok === null) {
                          const idx = si++;
                          const val = st.slots[idx];
                          return `<button data-slot="${idx}" style="width:52px;height:52px;border-radius:10px;border:2px dashed ${val !== null ? "#38bdf8" : "#64748b"};background:#0f172a;color:#38bdf8;font-size:22px;font-weight:800;cursor:pointer;">${val !== null ? val : "?"}</button>`;
                        }
                        const disp = tok === "*" ? "×" : tok === "/" ? "÷" : tok;
                        return `<span style="padding:4px 6px;">${disp}</span>`;
                      })
                      .join("");
                  })()}
                </div>

                <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:18px 0;">
                  ${p.tray
                    .map((digit) => {
                      const trayCount = p.tray.filter((d) => d === digit).length;
                      const usedCount = st.slots.filter((d) => d === digit).length;
                      const disabled = st.phase !== "RUNNING" || usedCount >= trayCount;
                      return `<button data-digit="${digit}" ${disabled ? "disabled" : ""} style="width:50px;height:50px;border-radius:10px;border:1px solid #475569;background:${disabled ? "#0f172a" : "#2563eb"};color:${disabled ? "#475569" : "#fff"};font-size:20px;font-weight:700;cursor:${disabled ? "not-allowed" : "pointer"};">${digit}</button>`;
                    })
                    .join("")}
                </div>

                ${
                  st.lastFeedback
                    ? `<div style="text-align:center;margin:10px 0;padding:8px 12px;border-radius:8px;background:${st.lastFeedback.type === "success" ? "#052e16" : st.lastFeedback.type === "error" ? "#450a0a" : "#422006"};color:#f8fafc;font-size:14px;">${st.lastFeedback.text}</div>`
                    : `<div style="text-align:center;color:#94a3b8;font-size:13px;margin:10px 0;">Hint: ${p.hint}</div>`
                }

                <div style="display:flex;justify-content:center;gap:10px;margin-top:16px;">
                  <button data-action="clear" style="background:#334155;color:#f8fafc;border:none;padding:10px 16px;border-radius:8px;cursor:pointer;">Clear</button>
                  <button data-action="skip" style="background:#334155;color:#f8fafc;border:none;padding:10px 16px;border-radius:8px;cursor:pointer;">Skip</button>
                  <button data-action="submit" style="background:#22c55e;color:#052e16;border:none;padding:10px 22px;border-radius:8px;font-weight:800;cursor:pointer;">Submit Answer</button>
                </div>
              </div>`
            : ""
        }
      </div>
    `;
  }

  root.addEventListener("change", (e) => {
    const filter = e.target.getAttribute("data-filter");
    if (filter === "difficulty") {
      engine.difficulty = e.target.value;
      engine.reset();
    } else if (filter === "topic") {
      engine.topic = e.target.value;
      engine.reset();
    }
  });

  root.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const action = btn.getAttribute("data-action");
    const digit = btn.getAttribute("data-digit");
    const slot = btn.getAttribute("data-slot");

    if (action === "start") engine.start();
    else if (action === "reset") engine.reset();
    else if (action === "clear") engine.clearAllSlots();
    else if (action === "skip") engine.skip();
    else if (action === "submit") engine.submit();
    else if (digit !== null) engine.placeDigit(Number(digit));
    else if (slot !== null) engine.clearSlot(Number(slot));
  });

  render(engine.state);
  return engine;
}

export default DigitChallengeEngine;
