"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Wrap } from "@/components/shared/Wrap";
import {
  buildExam,
  formatScore,
  grade,
  type ExamQuestion,
  type Result,
} from "@/lib/bpm-practice/exam";
import { grantAccess, saveAttempt, useAccess, useAttempts } from "@/lib/bpm-practice/session";
import { AttemptHistory } from "./AttemptHistory";

// Contraseña para los alumnos. Es una barrera sencilla, no una medida de seguridad.
const PASSWORD = "BPM-2627";

const LETTERS = ["a", "b", "c", "d"];

const primaryButton =
  "rounded-full border border-acento bg-acento px-6 py-3 font-bold text-sobre-acento transition-opacity hover:opacity-88";

type Stage =
  | { name: "intro" }
  | { name: "exam"; exam: ExamQuestion[] }
  | { name: "results"; exam: ExamQuestion[]; answers: (number | undefined)[]; result: Result };

function PasswordForm() {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (value.trim().toUpperCase() === PASSWORD) grantAccess();
    else setError(true);
  }

  return (
    <form onSubmit={submit} className="mt-8 max-w-[360px]">
      <label htmlFor="bpm-password" className="font-bold">
        Contraseña
      </label>
      <input
        id="bpm-password"
        type="password"
        autoComplete="off"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setError(false);
        }}
        aria-invalid={error}
        className="mt-2 block w-full rounded-lg border border-linea-fuerte bg-superficie px-4 py-3"
      />
      {error && (
        <p role="alert" className="mt-2 font-semibold text-red-600">
          La contraseña no es correcta.
        </p>
      )}
      <button type="submit" className={`mt-4 ${primaryButton}`}>
        Entrar
      </button>
    </form>
  );
}

function ExamForm({
  exam,
  onSubmit,
}: {
  exam: ExamQuestion[];
  onSubmit: (answers: (number | undefined)[]) => void;
}) {
  const [answers, setAnswers] = useState<(number | undefined)[]>(() =>
    Array(exam.length).fill(undefined),
  );
  const answered = answers.filter((a) => a !== undefined).length;

  // Avisa antes de recargar o cerrar: las respuestas sin entregar se perderían.
  useEffect(() => {
    if (answered === 0) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [answered]);

  function setAnswer(question: number, option: number | undefined) {
    setAnswers((prev) => prev.map((a, i) => (i === question ? option : a)));
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(answers);
      }}
    >
      {exam.map((question, i) => (
        <fieldset
          key={question.id}
          className="mt-6 rounded-xl border border-linea bg-superficie p-5"
        >
          <legend className="sr-only">Pregunta {i + 1}</legend>
          <p className="font-bold leading-relaxed">
            {i + 1}. {question.prompt}
          </p>
          <div className="mt-3 space-y-1">
            {question.options.map((option, j) => (
              <label
                key={option}
                className="flex cursor-pointer gap-3 rounded-lg p-2 leading-relaxed hover:bg-linea has-checked:bg-main"
              >
                <input
                  type="radio"
                  name={question.id}
                  checked={answers[i] === j}
                  onChange={() => setAnswer(i, j)}
                  className="mt-1.5 accent-(--acento)"
                />
                <span>
                  {LETTERS[j]}. {option}
                </span>
              </label>
            ))}
          </div>
          {answers[i] !== undefined && (
            <button
              type="button"
              onClick={() => setAnswer(i, undefined)}
              className="mt-2 text-[0.85rem] font-semibold text-gris underline underline-offset-4"
            >
              Dejar sin contestar
            </button>
          )}
        </fieldset>
      ))}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" className={primaryButton}>
          Entregar
        </button>
        <span className="text-gris">
          Ha contestado {answered} de {exam.length}
        </span>
      </div>
    </form>
  );
}

function Results({
  exam,
  answers,
  result,
}: {
  exam: ExamQuestion[];
  answers: (number | undefined)[];
  result: Result;
}) {
  const label = (question: ExamQuestion, i: number) => `${LETTERS[i]}. ${question.options[i]}`;

  return (
    <>
      <div className="mt-8 rounded-xl border border-linea-fuerte bg-superficie p-6">
        <p className="text-gris">Su nota</p>
        <p className="font-serif text-[2.6rem] font-bold">{formatScore(result.score)} / 10</p>
        <p>
          Aciertos: {result.correct} · Fallos: {result.wrong} · Sin contestar: {result.blank}
        </p>
      </div>

      {exam.map((question, i) => {
        const answer = answers[i];
        const status =
          answer === undefined ? "Sin contestar" : answer === question.correct ? "Acierto" : "Fallo";
        return (
          <article key={question.id} className="mt-6 rounded-xl border border-linea bg-superficie p-5">
            <p
              className={`text-[0.78rem] font-bold uppercase ${
                status === "Acierto"
                  ? "text-green-600"
                  : status === "Fallo"
                    ? "text-red-600"
                    : "text-gris"
              }`}
            >
              {status}
            </p>
            <p className="mt-1 font-bold leading-relaxed">
              {i + 1}. {question.prompt}
            </p>
            <p className="mt-3 leading-relaxed">
              <strong>Su respuesta:</strong>{" "}
              {answer === undefined ? "Sin contestar" : label(question, answer)}
            </p>
            <p className="mt-1 leading-relaxed">
              <strong>Respuesta correcta:</strong> {label(question, question.correct)}
            </p>
            <p className="mt-3 border-t border-linea pt-3 leading-relaxed text-gris">
              {question.explanation}
            </p>
          </article>
        );
      })}
    </>
  );
}

export function PracticeExam() {
  const unlocked = useAccess();
  const attempts = useAttempts();
  const [stage, setStage] = useState<Stage>({ name: "intro" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [stage.name]);

  function start() {
    setStage({ name: "exam", exam: buildExam() });
  }

  function finish(exam: ExamQuestion[], answers: (number | undefined)[]) {
    const result = grade(exam, answers);
    saveAttempt(result);
    setStage({ name: "results", exam, answers, result });
  }

  return (
    <Wrap className="py-14 max-[640px]:py-10">
      <div className="mx-auto max-w-[760px]">
        <h1 className="font-serif text-[clamp(1.7rem,4vw,2.4rem)] font-bold leading-tight">
          Introducción al Business Process Management
        </h1>
        <p className="mt-2 text-gris">Test de práctica</p>

        {!unlocked ? (
          <PasswordForm />
        ) : stage.name === "intro" ? (
          <>
            <p className="mt-6 leading-relaxed">
              El test consta de 25 preguntas tipo test de respuesta única, con cuatro opciones cada
              una. Cada respuesta correcta suma 0,4 puntos; cada respuesta incorrecta resta 0,13
              puntos; las preguntas no contestadas no suman ni restan. Al entregar verá su nota y la
              explicación de cada pregunta.
            </p>
            <p className="mt-4 rounded-lg border border-linea-fuerte p-4 font-semibold">
              Este test es solo de práctica. Sus preguntas no son las del examen final.
            </p>
            <button type="button" onClick={start} className={`mt-6 ${primaryButton}`}>
              {attempts.length ? "Hacer un test nuevo" : "Empezar el test"}
            </button>
            <AttemptHistory attempts={attempts} />
          </>
        ) : stage.name === "exam" ? (
          <ExamForm exam={stage.exam} onSubmit={(answers) => finish(stage.exam, answers)} />
        ) : (
          <>
            <Results exam={stage.exam} answers={stage.answers} result={stage.result} />
            <AttemptHistory attempts={attempts} />
            <button type="button" onClick={start} className={`mt-8 ${primaryButton}`}>
              Hacer un test nuevo
            </button>
          </>
        )}
      </div>
    </Wrap>
  );
}
