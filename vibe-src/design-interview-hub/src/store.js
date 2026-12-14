const { useEffect, useState } = React;

const store = {
  get(k, d) { try { const v = localStorage.getItem("dih2:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("dih2:" + k, JSON.stringify(v)); } catch {} },
};

// useState that survives reloads. Storage can throw (private windows), so it is always wrapped.
export const useStored = (k, d) => {
  const [v, setV] = useState(() => store.get(k, d));
  useEffect(() => store.set(k, v), [k, v]);
  return [v, setV];
};
