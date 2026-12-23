"use client";

import { useEffect, useState } from "react";

const isChunkFailure = (error) => {
  const message = `${error?.name ?? ""} ${error?.message ?? error ?? ""}`;
  return /ChunkLoadError|Failed to load chunk|Loading chunk \S+ failed/i.test(message);
};

/** Offer recovery when a tab still references assets from an earlier deployment. */
export const ChunkRecovery = ({ locale }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const onError = (event) => {
      const source = event.target?.src;
      if (source) {
        const url = new URL(source, window.location.href);
        if (url.origin === window.location.origin && url.pathname.startsWith("/_next/static/chunks/")) setFailed(true);
      } else if (isChunkFailure(event.error ?? event.message)) {
        setFailed(true);
      }
    };
    const onRejection = (event) => {
      if (isChunkFailure(event.reason)) setFailed(true);
    };
    window.addEventListener("error", onError, true);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError, true);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);

  if (!failed) return null;
  const tr = locale === "tr";
  return (
    <div role="alert" className="fixed bottom-4 left-1/2 z-[500] flex w-max max-w-[90vw] -translate-x-1/2 items-center gap-3 rounded-lg bg-[#222831] px-4 py-3 text-sm text-white shadow-lg">
      <span>{tr ? "Sayfanın bir bölümü yüklenemedi." : "A part of the page could not be loaded."}</span>
      <button type="button" className="font-bold underline" onClick={() => window.location.reload()}>
        {tr ? "Yenile" : "Reload"}
      </button>
      <button type="button" aria-label={tr ? "Kapat" : "Dismiss"} onClick={() => setFailed(false)}>×</button>
    </div>
  );
};
