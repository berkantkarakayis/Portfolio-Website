"use client";

import React from "react";
import { Panel, Empty } from "./Panel";

const ErrorList = ({ errors }) => (
  <ul className="space-y-2 text-xs">
    {errors.map((e) => (
      <li key={e.h} className="flex min-w-0 flex-wrap items-start justify-between gap-2 rounded-lg border border-[#ff5f56]/30 bg-[#ff5f56]/5 px-3 py-2">
        <div className="min-w-0 flex-1">
          <code className="[overflow-wrap:anywhere] text-[#ffb3ae]">{e.m}</code>
          {e.lastSessionAt > 0 && (
            <p className="mt-1 text-[color:var(--muted-color)]">Last session {new Date(e.lastSessionAt).toISOString().slice(0, 10)}</p>
          )}
        </div>
        <span className="shrink-0 tabular-nums text-[color:var(--muted-color)]">×{e.n} · {e.sessions} sess.</span>
      </li>
    ))}
  </ul>
);

export const Errors = ({ errors, diagnostics = [] }) => (
  <Panel title="JS errors" sub="deduplicated by message + first stack frame">
    {errors.length ? (
      <ErrorList errors={errors} />
    ) : (
      <Empty>no application errors recorded in this range</Empty>
    )}
    {diagnostics.length > 0 && (
      <details className="mt-3 text-xs text-[color:var(--muted-color)]">
        <summary className="cursor-pointer">Browser and chunk diagnostics ({diagnostics.length})</summary>
        <p className="my-2">These signatures may come from browser bridges or failed asset loads. Source is not confirmed.</p>
        <ErrorList errors={diagnostics} />
      </details>
    )}
  </Panel>
);
