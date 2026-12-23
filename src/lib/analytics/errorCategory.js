/** Classify known browser and asset failures without discarding their records. */
export const errorCategory = (message) => {
  const text = String(message ?? "");
  if (/Cannot read properties of undefined \(reading ['"]M_ID['"]\)/i.test(text) || /Error invoking postMessage: Java object is gone/i.test(text)) {
    return "browser";
  }
  if (/ChunkLoadError|Failed to load chunk|Loading chunk \S+ failed/i.test(text)) return "chunk";
  return "app";
};
