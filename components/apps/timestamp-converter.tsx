"use client";

import { useState } from "react";

export function TimestampConverter() {
  const [input, setInput] = useState("");
  const [unit, setUnit] = useState("seconds");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  return (
    <section aria-labelledby="timestamp-title" className="rounded-lg border bg-card p-5 sm:p-6">
      <h3 id="timestamp-title" className="text-lg font-semibold">Unix Timestamp Converter</h3>
      <p className="mt-1 text-sm text-muted-foreground">Convert an epoch value to an ISO 8601 date in UTC.</p>
      <form className="mt-4 space-y-3" onSubmit={(event) => {
        event.preventDefault();
        const value = input.trim();
        const milliseconds = Number(value) * (unit === "seconds" ? 1000 : 1);
        const date = new Date(milliseconds);
        if (!/^-?\d+$/.test(value) || Number.isNaN(date.getTime())) {
          setError("Enter a whole-number Unix timestamp within the supported date range.");
          setResult("");
          return;
        }
        setError("");
        setResult(date.toISOString());
      }}>
        <div className="grid min-[420px]:grid-cols-[minmax(0,1fr)_auto] gap-3">
          <label className="grid gap-1 text-sm font-medium">
            Unix timestamp
            <input className="tool-input" inputMode="text" value={input} maxLength={20} placeholder="1767225600" onChange={(event) => setInput(event.target.value)} />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Unit
            <select className="tool-input" value={unit} onChange={(event) => setUnit(event.target.value)}>
              <option value="seconds">Seconds</option>
              <option value="milliseconds">Milliseconds</option>
            </select>
          </label>
        </div>
        <button type="submit" className="tool-button">Convert to UTC</button>
      </form>
      {error && <p role="alert" className="mt-3 text-sm">{error}</p>}
      {result && <output aria-live="polite" className="mt-4 block break-all rounded-md bg-muted p-3 font-mono text-sm">{result}</output>}
    </section>
  );
}
