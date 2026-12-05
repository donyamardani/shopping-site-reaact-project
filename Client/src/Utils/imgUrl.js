export const imgUrl = (path) => {
  const p = Array.isArray(path) ? path[0] : path;
  if (!p) return "";
  if (p.startsWith("http")) return p;
  const base = (import.meta.env.VITE_BASE_URL || "").replace(/\/+$/, "");
  return `${base}/${p.replace(/^\/+/, "")}`;
};