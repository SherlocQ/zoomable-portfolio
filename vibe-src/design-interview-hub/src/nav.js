// Scroll position handed from "go back" to the page that is about to render.
// A page reads it once when it mounts, scrolls there, and clears it. Anything else starts at the top.
export const scrollMemo = { restore: null };
export const applyScroll = (el) => {
  const y = scrollMemo.restore ?? 0;
  scrollMemo.restore = null;
  el.scrollTo(0, y);
};
