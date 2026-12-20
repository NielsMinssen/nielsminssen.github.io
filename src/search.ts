// Recherche TF-IDF minimaliste, sans dépendance. Tourne dans le navigateur du visiteur :
// aucune donnée n'est envoyée nulle part.

export type Doc = {
  source: string;
  text: string;
  /** mots indexés mais non affichés (synonymes, formulations fréquentes) */
  keywords?: string;
};
export type Hit = Doc & { score: number };

const STOP = new Set(
  ("le la les un une des de du d l et ou a au aux en dans pour par sur avec ce ces cette se sa son ses mon ma mes ton ta tes " +
   "tu te toi je j me moi vous votre vos il elle on nous qui que qu quoi quel quelle quels quelles est es sont as ai avez " +
   "peux peut pouvez comment pourquoi combien fait faire fais est-ce ce c s y " +
   "the a an and or of to in on at for with by from is are was were be you your yours i me my can could how what which " +
   "who why where when do does did have has had into about tell").split(" "),
);

/** minuscules, sans accents, sans pluriel simple, racine grossière (6 premières lettres) */
export const normalize = (w: string) => w.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
export const stem = (w: string) => {
  let s = normalize(w).replace(/ies$/, "y");
  if (s.length > 3) s = s.replace(/s$/, "");
  return s.slice(0, 6);
};

export const tokenize = (s: string) =>
  normalize(s).split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w)).map(stem);

export function createIndex(docs: Doc[]) {
  const docTokens = docs.map((d) => tokenize(`${d.text} ${d.keywords ?? ""}`));
  const df = new Map<string, number>();
  for (const t of docTokens) for (const w of new Set(t)) df.set(w, (df.get(w) ?? 0) + 1);
  const idf = (w: string) => Math.log((docs.length + 1) / ((df.get(w) ?? 0) + 1)) + 1;

  const vectorize = (t: string[]) => {
    const v = new Map<string, number>();
    for (const w of t) v.set(w, (v.get(w) ?? 0) + 1);
    for (const [w, n] of v) v.set(w, n * idf(w));
    return v;
  };
  const norm = (v: Map<string, number>) => Math.sqrt([...v.values()].reduce((s, x) => s + x * x, 0)) || 1;
  const vectors = docTokens.map(vectorize);
  const norms = vectors.map(norm);

  return function search(query: string, k = 3, min = 0.06): { hits: Hit[]; terms: Set<string> } {
    const terms = new Set(tokenize(query));
    const q = vectorize([...terms]);
    const qn = norm(q);
    const hits = docs
      .map((d, i) => {
        let dot = 0;
        for (const [w, x] of q) dot += x * (vectors[i].get(w) ?? 0);
        return { ...d, score: dot / (qn * norms[i]) };
      })
      .filter((h) => h.score >= min)
      .sort((a, b) => b.score - a.score)
      .slice(0, k);
    return { hits, terms };
  };
}
