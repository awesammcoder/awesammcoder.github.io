import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
export { buildFacts } from "./facts";

/** Static HTML for the home page (English, dark mode). Used by scripts/prerender.mjs. */
export function render(): string {
  return renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}
