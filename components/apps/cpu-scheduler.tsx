"use client";

import { useState } from "react";

const algorithms = ["FCFS", "Round robin"] as const;
type Algorithm = (typeof algorithms)[number];

function simulate(bursts: number[], algorithm: Algorithm, quantum: number) {
  const remaining = [...bursts];
  const timeline: { process: number; start: number; end: number }[] = [];
  const finishedAt = bursts.map(() => 0);
  let time = 0;

  while (remaining.some((burst) => burst > 0)) {
    for (const [process, burst] of remaining.entries()) {
      if (burst === 0) continue;
      const duration = algorithm === "FCFS" ? burst : Math.min(quantum, burst);
      timeline.push({ process, start: time, end: time + duration });
      time += duration;
      remaining[process] -= duration;
      if (remaining[process] === 0) finishedAt[process] = time;
    }
  }

  const totalWait = finishedAt.reduce((sum, finish, process) => sum + finish - bursts[process], 0);
  return { timeline, averageWait: totalWait / bursts.length };
}

export function CpuScheduler() {
  const [bursts, setBursts] = useState("5, 3, 7");
  const [algorithm, setAlgorithm] = useState<Algorithm>("Round robin");
  const [quantum, setQuantum] = useState("2");
  const [result, setResult] = useState<ReturnType<typeof simulate>>();
  const [error, setError] = useState("");

  return (
    <section aria-labelledby="scheduler-title" className="rounded-lg border bg-card p-5 sm:p-6">
      <h3 id="scheduler-title" className="text-lg font-semibold">CPU Scheduler</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Compare FCFS and round robin. All processes arrive at time 0, in the order entered.
      </p>
      <form className="mt-4 space-y-3" onSubmit={(event) => {
        event.preventDefault();
        const durations = bursts.split(",").map((value) => Number(value.trim()));
        const slice = Number(quantum);
        if (durations.length > 8 || durations.some((value) => !Number.isInteger(value) || value < 1 || value > 20)) {
          setError("Enter 1 to 8 comma-separated burst times, each a whole number from 1 to 20.");
          setResult(undefined);
          return;
        }
        if (algorithm === "Round robin" && (!Number.isInteger(slice) || slice < 1 || slice > 20)) {
          setError("Enter a whole-number time quantum from 1 to 20.");
          setResult(undefined);
          return;
        }
        setError("");
        setResult(simulate(durations, algorithm, slice));
      }}>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="grid gap-1 text-sm font-medium">
            Burst times
            <input className="tool-input" value={bursts} maxLength={64} onChange={(event) => setBursts(event.target.value)} />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Algorithm
            <select className="tool-input" value={algorithm} onChange={(event) => {
              setAlgorithm(event.target.value === "FCFS" ? "FCFS" : "Round robin");
            }}>
              {algorithms.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Time quantum
            <input className="tool-input disabled:opacity-50" type="number" value={quantum} disabled={algorithm === "FCFS"} onChange={(event) => setQuantum(event.target.value)} />
          </label>
        </div>
        <button type="submit" className="tool-button">Run simulation</button>
      </form>
      {error && <p role="alert" className="mt-3 text-sm">{error}</p>}
      {result && (
        <div aria-live="polite" className="mt-4">
          <p className="text-sm">Average waiting time: <strong>{result.averageWait.toFixed(2)}</strong></p>
          <ol aria-label="Schedule by time slice" className="mt-2 flex flex-wrap gap-1.5">
            {result.timeline.map(({ process, start, end }) => (
              <li key={start} className="rounded-md bg-muted px-2 py-1 font-mono text-xs">
                P{process + 1} · {start}–{end}
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
