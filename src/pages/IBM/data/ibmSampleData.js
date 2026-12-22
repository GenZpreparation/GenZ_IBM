export const IBM_TRACK_OVERVIEW = {
  company: 'IBM',
  role: 'Associate System Engineer (ASE) / Software Developer',
  packageRange: '4.5 – 6.5 LPA (India Campus)',
  accent: '#2563eb',
  rounds: [
    {
      id: 'round_1',
      number: 'Round 1',
      title: 'Coding & Technical MCQs (HackerRank)',
      duration: '55–60 mins',
      format: '2 Coding Problems + 5–6 CS / SQL MCQs',
      cutoff: 'Elimination Round (High Weightage on Coding)',
      description: 'Tests Arrays, Strings, Hashing, Number/Base Conversions, and core DBMS/SQL/OS fundamentals on HackerRank.',
    },
    {
      id: 'round_2',
      number: 'Round 2',
      title: 'Cognitive Ability & Aptitude Assessment',
      duration: '25–30 mins',
      format: 'Number Series, Logical Puzzles & Cognitive Agility',
      cutoff: 'Elimination Round',
      description: 'Evaluates numerical reasoning, pattern recognition, working memory, and analytical speed.',
    },
    {
      id: 'round_3',
      number: 'Round 3',
      title: 'English Language / Business Communication Test',
      duration: '15–20 mins',
      format: '10–20 MCQs (Grammar, Active/Passive, Error Spotting, Vocab)',
      cutoff: 'Qualifying Elimination Round',
      description: 'Assesses corporate English accuracy, tenses, subject-verb agreement, prepositions, and reading comprehension.',
    },
    {
      id: 'round_4',
      number: 'Round 4',
      title: 'Group Discussion (On-Campus Drives)',
      duration: '10–15 mins',
      format: 'Panel-Moderated Group Discussion (8–12 Candidates)',
      cutoff: 'Shortlisting for Interview',
      description: 'Tests structured communication, active listening, teamwork, and clarity on emerging tech or current affairs.',
    },
    {
      id: 'round_5',
      number: 'Round 5',
      title: 'Technical + HR Interview',
      duration: '30–40 mins',
      format: 'Live Technical Q&A + Resume Walkthrough + Behavioral HR',
      cutoff: 'Final Selection',
      description: 'Deep-dives into HackerRank code explanation, OOPs, SQL queries, resume projects, and IBM core values.',
    },
  ],
};

export const IBM_ASSESSMENT_MCQS = [
  {
    id: 'ibm_mcq_1',
    round: 'round_1',
    topic: 'Number Series',
    difficulty: 'Medium',
    examTag: 'IBM ASE • 2025',
    text: 'Find the missing term in the series: 7, 15, 32, 67, 138, ?',
    options: ['279', '281', '275', '283'],
    correct: 1,
    solution: {
      concept: 'Progressive Multiplication + Increasing Offset',
      formula: 'Next = (Current × 2) + (1, 2, 3, 4, 5)',
      steps: [
        '7 × 2 + 1 = 15',
        '15 × 2 + 2 = 32',
        '32 × 2 + 3 = 67',
        '67 × 2 + 4 = 138',
        '138 × 2 + 5 = 281',
      ],
      shortcut: 'Check 138 × 2 = 276 and add +5 → 281.',
      finalAnswer: '281 → Option B is correct.',
    },
  },
  {
    id: 'ibm_mcq_2',
    round: 'round_2',
    topic: 'English Grammar',
    difficulty: 'Easy',
    examTag: 'IBM Communication • 2025',
    text: 'Choose the grammatically correct sentence for a formal client update:',
    options: [
      'Neither the manager nor the engineers was informed about the deployment.',
      'Neither the manager nor the engineers were informed about the deployment.',
      'Neither the manager or the engineers were informed about the deployment.',
      'Neither the manager nor the engineers has been informed about the deployment.',
    ],
    correct: 1,
    solution: {
      concept: 'Subject-Verb Agreement with "Neither...nor"',
      formula: 'Verb agrees with the nearer subject ("engineers" → plural → "were")',
      steps: [
        '"Neither" always pairs with "nor", eliminating Option C.',
        'The noun closer to the verb is "engineers" (plural), so it takes the plural verb "were".',
      ],
      shortcut: 'Match the verb to the noun immediately after "nor".',
      finalAnswer: 'Option B is correct.',
    },
  },
];

export const IBM_CODING_PROBLEMS = [
  {
    id: 'ibm_code_1',
    round: 'round_1',
    title: 'Compress Consecutive Characters',
    difficulty: 'Easy-Medium',
    topic: 'Strings',
    description:
      'Given a string s consisting of lowercase English letters, compress consecutive repeating characters by writing the character followed by its count (only if count > 1). Return the compressed string.',
    inputFormat: 'A single string s (1 <= s.length <= 10^5).',
    outputFormat: 'Compressed string.',
    constraints: ['1 <= s.length <= 10^5', 's contains only lowercase English letters'],
    examples: [
      {
        input: 's = "aaabbcdddd"',
        output: '"a3b2cd4"',
        explanation: '"aaa" → "a3", "bb" → "b2", "c" (count 1) → "c", "dddd" → "d4".',
      },
    ],
    pythonCode: `def compress_string(s: str) -> str:
    if not s:
        return ""
    res = []
    count = 1
    for i in range(1, len(s)):
        if s[i] == s[i - 1]:
            count += 1
        else:
            res.append(s[i - 1] + (str(count) if count > 1 else ""))
            count = 1
    res.append(s[-1] + (str(count) if count > 1 else ""))
    return "".join(res)`,
    javaCode: `class Solution {
    public String compressString(String s) {
        StringBuilder sb = new StringBuilder();
        int count = 1;
        for (int i = 1; i <= s.length(); i++) {
            if (i < s.length() && s.charAt(i) == s.charAt(i - 1)) {
                count++;
            } else {
                sb.append(s.charAt(i - 1));
                if (count > 1) sb.append(count);
                count = 1;
            }
        }
        return sb.toString();
    }
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
  },
];

export const IBM_INTERVIEW_QA = [
  {
    id: 'ibm_int_1',
    category: 'Technical',
    question: 'What is the difference between an Abstract Class and an Interface in Java 17?',
    answer:
      'An abstract class can have state (instance fields), constructors, and concrete/abstract methods, supporting single inheritance. An interface defines a contract (supporting multiple inheritance), cannot have instance state (only public static final constants), and can provide default/static/private helper methods.',
    tip: 'Give a real-world example like PaymentGateway interface vs BaseDatabaseRepository abstract class.',
  },
  {
    id: 'ibm_int_2',
    category: 'HR / Behavioral',
    question: 'Why do you want to join IBM, and how do you handle tight project deadlines?',
    answer:
      'Highlight IBM\'s hybrid cloud, enterprise AI (watsonx), and engineering culture. For deadlines, mention breaking tasks into milestones, communicating blockers early, and prioritizing core deliverables.',
    tip: 'Use the STAR method (Situation, Task, Action, Result) with a real college or internship example.',
  },
];
