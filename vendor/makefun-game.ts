// make.fun game integration shim (offline, no network calls).
export function reportScore(score: number): void {
  try { window.parent?.postMessage({ type: "makefun:score", score }, "*"); } catch {}
}
