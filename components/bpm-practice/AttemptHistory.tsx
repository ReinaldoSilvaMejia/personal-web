import { formatScore } from "@/lib/bpm-practice/exam";
import type { Attempt } from "@/lib/bpm-practice/session";

function difference(current: Attempt, previous?: Attempt) {
  if (!previous) return "—";
  const delta = Math.round((current.score - previous.score) * 100) / 100;
  if (delta === 0) return "Igual";
  return `${delta > 0 ? "▲ +" : "▼ −"}${formatScore(Math.abs(delta))}`;
}

export function AttemptHistory({ attempts }: { attempts: Attempt[] }) {
  if (attempts.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="font-serif text-[1.3rem] font-bold">Sus intentos en esta sesión</h2>
      <p className="mt-1 text-[0.9rem] text-gris">
        Se guardan solo en su navegador y se borran al cerrar la pestaña.
      </p>
      <div className="mt-4 overflow-x-auto rounded-xl border border-linea bg-superficie">
        <table className="w-full text-left text-[0.95rem]">
          <thead className="text-[0.78rem] uppercase text-gris">
            <tr>
              {["Intento", "Nota", "Cambio", "Aciertos", "Fallos", "Sin contestar"].map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-bold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {attempts.map((attempt, i) => (
              <tr key={attempt.at} className="border-t border-linea">
                <td className="px-4 py-3">{i + 1}</td>
                <td className="px-4 py-3 font-bold">{formatScore(attempt.score)}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {difference(attempt, attempts[i - 1])}
                </td>
                <td className="px-4 py-3">{attempt.correct}</td>
                <td className="px-4 py-3">{attempt.wrong}</td>
                <td className="px-4 py-3">{attempt.blank}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
