import { useEffect, useState } from "react";

/**
 * Tiny hash router: "#/work/<slug>" opens a case study, anything else is the
 * home page. Hash routes work on GitHub Pages without a 404.html fallback and
 * keep case-study links shareable.
 */
export type Route =
  | { page: "home"; section?: string }
  | { page: "work"; slug: string }
  | { page: "for"; industry: string };

const parse = (hash: string): Route => {
  const m = hash.match(/^#\/work\/([\w-]+)/);
  if (m) return { page: "work", slug: m[1] };
  const f = hash.match(/^#\/for\/([\w-]+)/);
  if (f) return { page: "for", industry: f[1] };
  const section = hash.replace(/^#\/?/, "");
  return { page: "home", section: section || undefined };
};

export function useHashRoute(): Route {
  // Server render and the first client render both start on the home page;
  // the real hash is applied after mount so hydration matches the prerendered HTML.
  const [route, setRoute] = useState<Route>({ page: "home" });
  useEffect(() => {
    const onChange = () => setRoute(parse(window.location.hash));
    onChange();
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}
