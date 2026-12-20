import { QUESTIONS, type Question } from "./questions";

export const EXAM_SIZE = 25;
export const POINTS_CORRECT = 0.4;
export const POINTS_WRONG = 0.13;

export type ExamQuestion = Question;

export type Result = {
  score: number;
  correct: number;
  wrong: number;
  blank: number;
};

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** 25 preguntas al azar, como máximo una por grupo de variantes, con las opciones mezcladas. */
export function buildExam(): ExamQuestion[] {
  const pool: Question[] = [];
  const groups = new Map<string, Question[]>();
  for (const question of QUESTIONS) {
    if (!question.group) pool.push(question);
    else groups.set(question.group, [...(groups.get(question.group) ?? []), question]);
  }
  for (const variants of groups.values()) pool.push(shuffle(variants)[0]);

  return shuffle(pool)
    .slice(0, EXAM_SIZE)
    .map((question) => {
      const order = shuffle(question.options.map((_, i) => i));
      return {
        ...question,
        options: order.map((i) => question.options[i]),
        correct: order.indexOf(question.correct),
      };
    });
}

/** `answers[i]` es el índice marcado en la pregunta i, o undefined si está sin contestar. */
export function grade(exam: ExamQuestion[], answers: (number | undefined)[]): Result {
  let correct = 0;
  let wrong = 0;
  exam.forEach((question, i) => {
    if (answers[i] === undefined) return;
    if (answers[i] === question.correct) correct++;
    else wrong++;
  });
  const raw = correct * POINTS_CORRECT - wrong * POINTS_WRONG;
  return {
    score: Math.round(Math.max(0, raw) * 100) / 100,
    correct,
    wrong,
    blank: exam.length - correct - wrong,
  };
}

export function formatScore(score: number): string {
  return score.toLocaleString("es-ES", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
