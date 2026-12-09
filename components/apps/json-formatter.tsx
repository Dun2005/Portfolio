"use client";

import { useState } from "react";

function formatJson(input: string, indent: number) {
  JSON.parse(input);

  // Keep original numbers, strings, and keys, including values beyond JS number precision.
  const tokens = input.match(/"(?:[^"\\]|\\.)*"|[{}\[\],:]|[^\s{}\[\],:"]+/g) ?? [];
  if (indent === 0) return tokens.join("");

  let depth = 0;
  const newline = () => "\n" + " ".repeat(depth * indent);

  return tokens.map((token, index) => {
    const previous = tokens[index - 1];
    if (token === "}" || token === "]") {
      depth -= 1;
      return (previous === "{" || previous === "[" ? "" : newline()) + token;
    }

    const prefix = previous === "{" || previous === "[" || previous === ","
      ? newline()
      : previous === ":" ? " " : "";
    if (token === "{" || token === "[") depth += 1;
    return prefix + token;
  }).join("");
}

export function JsonFormatter() {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  function format(indent: number) {
    try {
      setInput(formatJson(input, indent));
      setError("");
    } catch {
      setError("Enter valid JSON and try again.");
    }
  }

  return (
    <section aria-labelledby="json-title" className="rounded-lg border bg-card p-5 sm:p-6">
      <h3 id="json-title" className="text-lg font-semibold">JSON Formatter</h3>
      <p className="mt-1 text-sm text-muted-foreground">Validate, format, or minify JSON in your browser.</p>
      <label className="mt-4 grid gap-1 text-sm font-medium">
        JSON input
        <textarea
          className="tool-input font-mono"
          rows={5}
          spellCheck={false}
          value={input}
          placeholder={'{"service":"portfolio","status":"ok"}'}
          onChange={(event) => {
            setInput(event.target.value);
            setError("");
          }}
        />
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="tool-button" onClick={() => format(2)}>Format</button>
        <button type="button" className="tool-button" onClick={() => format(0)}>Minify</button>
      </div>
      {error && <p role="alert" className="mt-3 text-sm">{error}</p>}
    </section>
  );
}
