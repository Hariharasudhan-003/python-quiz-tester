"""Interactive Python Quiz & Knowledge Tester (Mini Project).

A dynamic OOP multiple-choice quiz engine testing Python, OOPs, DSA, and CS
fundamentals with randomized questions & options, timer tracking, explanations,
and persistent JSON high score leaderboard.
"""

from __future__ import annotations

import json
import random
import time
from dataclasses import dataclass
from datetime import datetime
from pathlib import Path
from typing import List, Optional


BASE_DIR = Path(__file__).resolve().parent
HIGHSCORE_FILE = BASE_DIR / "highscores.json"


@dataclass(frozen=True)
class Question:
    """Represents a single multiple-choice question."""

    category: str
    difficulty: str
    prompt: str
    options: List[str]
    answer_index: int
    explanation: str
    code: str = ""


QUESTION_BANK: List[Question] = [
    Question(
        category="Python Basics",
        difficulty="Easy",
        prompt="Which of the following Python data types is immutable?",
        options=["list", "dict", "tuple", "set"],
        answer_index=2,
        explanation="Tuples cannot be modified after creation, unlike lists, dicts, and sets.",
    ),
    Question(
        category="Python Basics",
        difficulty="Easy",
        prompt="What is the output of the code below?",
        code="print(len([1, 2, 3] * 2))",
        options=["3", "6", "5", "TypeError"],
        answer_index=1,
        explanation="Multiplying a list by 2 repeats its elements: [1, 2, 3, 1, 2, 3], length 6.",
    ),
    Question(
        category="Python Basics",
        difficulty="Medium",
        prompt="What does Python slicing 'Python'[::-1] return?",
        options=["'Python'", "'nohtyP'", "'Pto'", "IndexError"],
        answer_index=1,
        explanation="A step of -1 traverses the sequence backward, reversing the string.",
    ),
    Question(
        category="Python Basics",
        difficulty="Medium",
        prompt="What is the difference between 'is' and '==' in Python?",
        options=[
            "'is' checks value, '==' checks identity",
            "'is' checks object identity, '==' checks value equality",
            "Both do the exact same thing",
            "'is' only works on integers",
        ],
        answer_index=1,
        explanation="'==' compares values while 'is' checks whether both variables reference the same object in memory.",
    ),
    Question(
        category="Python Basics",
        difficulty="Hard",
        prompt="What will this snippet output?",
        code="def add(x, lst=[]):\n    lst.append(x)\n    return lst\nprint(add(1), add(2))",
        options=["[1] [2]", "[1] [1, 2]", "[1, 2] [1, 2]", "TypeError"],
        answer_index=2,
        explanation="Default mutable arguments are evaluated once at function definition, and print() evaluates both calls before printing the same shared list object.",
    ),
    Question(
        category="OOPs",
        difficulty="Easy",
        prompt="Which method automatically runs when a new object is created from a class?",
        options=["__start__", "__new_obj__", "__init__", "__create__"],
        answer_index=2,
        explanation="__init__ is the initializer method invoked after a new instance is allocated.",
    ),
    Question(
        category="OOPs",
        difficulty="Easy",
        prompt="Which OOP pillar allows hiding internal state behind public methods?",
        options=["Inheritance", "Encapsulation", "Polymorphism", "Overloading"],
        answer_index=1,
        explanation="Encapsulation bundles data and methods together and restricts direct access to internal state.",
    ),
    Question(
        category="OOPs",
        difficulty="Medium",
        prompt="What is the purpose of super() in Python inheritance?",
        options=[
            "Deletes the parent class",
            "Calls a method from the parent (super) class",
            "Creates a static variable",
            "Converts a class into a module",
        ],
        answer_index=1,
        explanation="super() returns a proxy object that delegates method calls to the next class in the MRO.",
    ),
    Question(
        category="OOPs",
        difficulty="Medium",
        prompt="Which Python module is used to define Abstract Base Classes (ABCs)?",
        options=["abstract", "oop", "abc", "meta"],
        answer_index=2,
        explanation="The standard library 'abc' module provides ABC and @abstractmethod.",
    ),
    Question(
        category="OOPs",
        difficulty="Hard",
        prompt="What order does Python use to resolve methods in multiple inheritance?",
        options=["Alphabetical order", "C3 Linearization (MRO)", "Reverse definition order", "Random order"],
        answer_index=1,
        explanation="Python uses C3 Linearization to compute a deterministic Method Resolution Order (Class.__mro__).",
    ),
    Question(
        category="DSA & Algorithms",
        difficulty="Easy",
        prompt="Which data structure follows the LIFO (Last In, First Out) principle?",
        options=["Queue", "Stack", "Linked List", "Hash Table"],
        answer_index=1,
        explanation="A Stack removes the most recently pushed element first (LIFO).",
    ),
    Question(
        category="DSA & Algorithms",
        difficulty="Easy",
        prompt="What is the time complexity of Binary Search on a sorted list of size n?",
        options=["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        answer_index=1,
        explanation="Binary search halves the search space each iteration, yielding O(log n).",
    ),
    Question(
        category="DSA & Algorithms",
        difficulty="Medium",
        prompt="What is the average-case lookup complexity of a Python dictionary key?",
        options=["O(1)", "O(log n)", "O(n)", "O(n^2)"],
        answer_index=0,
        explanation="Python dicts use hash tables, giving average-case O(1) lookups.",
    ),
    Question(
        category="DSA & Algorithms",
        difficulty="Medium",
        prompt="Which sorting algorithm does Python's built-in sorted() use?",
        options=["Quick Sort", "Bubble Sort", "Timsort", "Selection Sort"],
        answer_index=2,
        explanation="Timsort is a hybrid stable sorting algorithm derived from merge sort and insertion sort.",
    ),
    Question(
        category="DSA & Algorithms",
        difficulty="Hard",
        prompt="Which traversal of a Binary Search Tree (BST) prints nodes in sorted order?",
        options=["Pre-order", "In-order", "Post-order", "Level-order"],
        answer_index=1,
        explanation="In-order traversal (Left -> Root -> Right) visits BST keys in ascending order.",
    ),
    Question(
        category="SQL & CS Core",
        difficulty="Easy",
        prompt="Which SQL command removes rows from a table while keeping its structure?",
        options=["DROP TABLE", "DELETE", "ALTER", "REMOVE"],
        answer_index=1,
        explanation="DELETE removes rows (optionally filtered with WHERE) while preserving the table schema.",
    ),
    Question(
        category="SQL & CS Core",
        difficulty="Easy",
        prompt="Which Git command downloads commits from a remote and merges them?",
        options=["git push", "git commit", "git pull", "git clone"],
        answer_index=2,
        explanation="git pull runs git fetch followed by git merge on the current branch.",
    ),
    Question(
        category="SQL & CS Core",
        difficulty="Medium",
        prompt="Which JOIN returns all rows from the left table and matching rows from the right?",
        options=["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "CROSS JOIN"],
        answer_index=1,
        explanation="LEFT JOIN preserves every row from the left table, filling unmatched right columns with NULL.",
    ),
    Question(
        category="SQL & CS Core",
        difficulty="Medium",
        prompt="Which HTTP status code means a resource was not found?",
        options=["200", "301", "404", "500"],
        answer_index=2,
        explanation="404 Not Found indicates the server could not locate the requested resource.",
    ),
    Question(
        category="SQL & CS Core",
        difficulty="Hard",
        prompt="What does ACID stand for in Relational Database Management Systems?",
        options=[
            "Atomicity, Consistency, Isolation, Durability",
            "Accuracy, Concurrency, Integrity, Data",
            "Access, Control, Index, Design",
            "Async, Cached, Indexed, Distributed",
        ],
        answer_index=0,
        explanation="ACID guarantees reliable database transactions even in the presence of errors or crashes.",
    ),
]


class HighScoreStore:
    """Persists quiz high scores in a JSON file."""

    def __init__(self, path: Path = HIGHSCORE_FILE) -> None:
        self.path = path
        self.scores: List[dict] = []
        self.load()

    def load(self) -> None:
        if not self.path.exists():
            self.scores = []
            return
        try:
            data = json.loads(self.path.read_text(encoding="utf-8"))
            self.scores = data if isinstance(data, list) else []
        except (json.JSONDecodeError, OSError):
            self.scores = []

    def save(self) -> None:
        self.scores.sort(key=lambda r: (-r["percent"], -r["score"], r["time_taken"]))
        self.scores = self.scores[:10]
        self.path.write_text(json.dumps(self.scores, indent=2), encoding="utf-8")

    def add(
        self,
        player: str,
        category: str,
        difficulty: str,
        score: int,
        total: int,
        time_taken: float,
    ) -> dict:
        entry = {
            "player": player.strip() or "Anonymous",
            "category": category,
            "difficulty": difficulty,
            "score": score,
            "total": total,
            "percent": round((score / total) * 100, 1) if total else 0.0,
            "time_taken": round(time_taken, 1),
            "date": datetime.now().strftime("%Y-%m-%d %H:%M"),
        }
        self.scores.append(entry)
        self.save()
        return entry


class QuizEngine:
    """Selects, shuffles, and evaluates quiz questions."""

    def __init__(self, bank: List[Question] = QUESTION_BANK) -> None:
        self.bank = bank

    def categories(self) -> List[str]:
        return sorted({q.category for q in self.bank})

    def build_quiz(
        self,
        category: str = "All Topics",
        difficulty: str = "All Levels",
        count: int = 10,
        seed: Optional[int] = None,
    ) -> List[dict]:
        rng = random.Random(seed)
        pool = [
            q
            for q in self.bank
            if (category == "All Topics" or q.category == category)
            and (difficulty == "All Levels" or q.difficulty == difficulty)
        ]
        if not pool:
            pool = list(self.bank)
        rng.shuffle(pool)
        selected = pool[: min(count, len(pool))]

        prepared: List[dict] = []
        for q in selected:
            indexed_opts = list(enumerate(q.options))
            rng.shuffle(indexed_opts)
            shuffled_opts = [opt for _, opt in indexed_opts]
            correct_pos = next(
                i for i, (orig_i, _) in enumerate(indexed_opts) if orig_i == q.answer_index
            )
            prepared.append(
                {
                    "category": q.category,
                    "difficulty": q.difficulty,
                    "prompt": q.prompt,
                    "code": q.code,
                    "options": shuffled_opts,
                    "correct_index": correct_pos,
                    "explanation": q.explanation,
                }
            )
        return prepared


def print_leaderboard(store: HighScoreStore) -> None:
    print("\n" + "=" * 78)
    print("  TOP HIGH SCORES")
    print("=" * 78)
    if not store.scores:
        print("  No high scores recorded yet.")
    else:
        print(f"  {'#':<4} {'Player':<16} {'Category':<18} {'Score':<9} {'Acc %':>7} {'Time':>8}")
        print("-" * 78)
        for idx, row in enumerate(store.scores, start=1):
            print(
                f"  {idx:<4} {row['player'][:15]:<16} {row['category'][:17]:<18} "
                f"{row['score']}/{row['total']:<6} {row['percent']:>6.1f}% {row['time_taken']:>6.1f}s"
            )
    print("=" * 78)


def run_cli_quiz(engine: QuizEngine, store: HighScoreStore) -> None:
    print("\n--- Start New Quiz ---")
    player = input("Enter your name [Guest]: ").strip() or "Guest"

    cats = ["All Topics"] + engine.categories()
    print("\nSelect Category:")
    for i, c in enumerate(cats, start=1):
        print(f"  {i}. {c}")
    c_raw = input(f"Choice (1-{len(cats)}) [1]: ").strip()
    category = cats[int(c_raw) - 1] if c_raw.isdigit() and 1 <= int(c_raw) <= len(cats) else "All Topics"

    diffs = ["All Levels", "Easy", "Medium", "Hard"]
    print("\nSelect Difficulty:")
    for i, d in enumerate(diffs, start=1):
        print(f"  {i}. {d}")
    d_raw = input("Choice (1-4) [1]: ").strip()
    difficulty = diffs[int(d_raw) - 1] if d_raw.isdigit() and 1 <= int(d_raw) <= 4 else "All Levels"

    count_raw = input("Number of questions (5-20) [5]: ").strip()
    count = int(count_raw) if count_raw.isdigit() and 1 <= int(count_raw) <= 20 else 5

    questions = engine.build_quiz(category=category, difficulty=difficulty, count=count)
    labels = ["A", "B", "C", "D"]
    score = 0
    streak = 0
    best_streak = 0
    start_time = time.time()

    print(f"\nStarting quiz: {len(questions)} questions | {category} | {difficulty}")
    for idx, q in enumerate(questions, start=1):
        print(f"\n[Q{idx}/{len(questions)}] ({q['category']} • {q['difficulty']})")
        print(q["prompt"])
        if q["code"]:
            print("  " + "-" * 40)
            for line in q["code"].splitlines():
                print(f"  {line}")
            print("  " + "-" * 40)
        for opt_i, opt in enumerate(q["options"]):
            print(f"  {labels[opt_i]}. {opt}")

        while True:
            ans = input("Your answer (A/B/C/D): ").strip().upper()
            if ans in labels[: len(q["options"])]:
                chosen = labels.index(ans)
                break
            print("  Please enter A, B, C, or D.")

        if chosen == q["correct_index"]:
            score += 1
            streak += 1
            best_streak = max(best_streak, streak)
            print(f"  Correct! (Streak: {streak})")
        else:
            streak = 0
            correct_lbl = labels[q["correct_index"]]
            print(f"  Wrong! Correct answer: {correct_lbl}. {q['options'][q['correct_index']]}")
        print(f"  Info: {q['explanation']}")

    elapsed = time.time() - start_time
    entry = store.add(player, category, difficulty, score, len(questions), elapsed)
    print("\n" + "=" * 54)
    print(f"  Quiz Complete! Player: {entry['player']}")
    print(f"  Score       : {score} / {len(questions)} ({entry['percent']:.1f}%)")
    print(f"  Time Taken  : {elapsed:.1f} seconds")
    print(f"  Best Streak : {best_streak}")
    print("=" * 54)


def main() -> None:
    engine = QuizEngine()
    store = HighScoreStore()
    while True:
        print("\n==============================================")
        print("  Interactive Python Quiz & Knowledge Tester")
        print("==============================================")
        print("  1. Start New Quiz")
        print("  2. View High Score Leaderboard")
        print("  3. Exit")
        print("==============================================")
        try:
            choice = input("Choose an option (1-3): ").strip()
        except (EOFError, KeyboardInterrupt):
            print("\nGoodbye!")
            break
        if choice == "1":
            run_cli_quiz(engine, store)
        elif choice == "2":
            print_leaderboard(store)
        elif choice == "3":
            print("Goodbye! High scores saved in highscores.json.")
            break
        else:
            print("Invalid choice. Enter 1, 2, or 3.")


if __name__ == "__main__":
    main()
