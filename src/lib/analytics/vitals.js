import { onCLS, onFCP, onINP, onLCP, onTTFB } from "web-vitals";

export const startVitals = (state, { markDirty }) => {
  const report = ({ name, value }) => {
    const normalized = name === "CLS" ? Math.round(value * 1000) / 1000 : Math.round(value);
    // web-vitals emits provisional values before the page is hidden. Keep the
    // latest value, rather than whichever callback happened to arrive first.
    state.eng.vit[name] = normalized;
    markDirty();
  };
  const opts = { reportAllChanges: true };
  onLCP(report, opts);
  onCLS(report, opts);
  onINP(report, opts);
  onFCP(report, opts);
  onTTFB(report, opts);
};
